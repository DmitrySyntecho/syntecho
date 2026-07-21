import 'server-only'
import type { CtmSubmission } from './ctm-client'

/**
 * CallTrackingMetrics (CTM) FormReactor — server-side forwarder (SOP §6.3).
 *
 * Browser-direct POST is rejected for www.syntecho.com (422 authenticity token),
 * so we always proxy. Client must still send visitor_sid for Session Data.
 */

const ENDPOINT = 'https://api.calltrackingmetrics.com/api/v1/formreactor'

export type CtmSendResult = {
  ok: boolean
  refId?: number
  trackbackId?: string
  /** true when CTM echoed visitor_sid as trackback_id (session bind signal). */
  sessionBound?: boolean
  error?: string
}

function digitsOnly(value: string | undefined | null): string {
  return (value ?? '').replace(/\D/g, '')
}

/** Env values sometimes pick up a trailing "-" from copy/paste. */
function cleanEnv(value: string | undefined): string {
  return (value ?? '').trim().replace(/-+$/, '')
}

export function isCtmConfigured(): boolean {
  return Boolean(cleanEnv(process.env.CTM_FORM_REACTOR_ID) && cleanEnv(process.env.CTM_API_KEY))
}

export async function sendToCtm(
  submission: CtmSubmission | undefined | null,
): Promise<CtmSendResult> {
  if (!submission || typeof submission !== 'object') {
    return { ok: false, error: 'no submission' }
  }

  const formReactorId = cleanEnv(process.env.CTM_FORM_REACTOR_ID)
  const apiKey = cleanEnv(process.env.CTM_API_KEY)
  if (!formReactorId || !apiKey) {
    console.warn('[ctm] skipped: CTM_FORM_REACTOR_ID / CTM_API_KEY not configured')
    return { ok: false, error: 'not configured' }
  }

  let phone = digitsOnly(submission.phone_number)
  if (phone.length === 11 && phone.startsWith('1')) phone = phone.slice(1)
  if (phone.length < 10) {
    console.warn('[ctm] skipped: phone_number required (got', phone.length, 'digits)')
    return { ok: false, error: 'phone required' }
  }

  const name = submission.caller_name?.trim() || ''
  const email = submission.email?.trim() || ''
  const sid = submission.visitor_sid ? String(submission.visitor_sid).trim() : ''

  try {
    // urlencoded — same contract as SOP curl examples; reliable on Node runtimes.
    const body = new URLSearchParams()

    if (name) body.set('caller_name', name)
    if (email) body.set('email', email)
    body.set('phone_number', phone)
    body.set('country_code', (submission.country_code || '1').replace('+', ''))

    if (submission.message?.trim()) body.set('message', submission.message.trim())

    if (name) body.set('custom_fields[client_full_name]', name)
    if (email) body.set('custom_fields[client_email_address]', email)

    for (const [key, value] of Object.entries(submission.custom || {})) {
      if (value !== null && value !== undefined && String(value).trim() !== '') {
        body.set(`custom_fields[${key}]`, String(value))
      }
    }

    if (sid) {
      body.set('visitor_sid', sid)
    } else {
      console.warn('[ctm] FormReactor post without visitor_sid — Session Data will be empty')
    }

    if (submission.embed_url?.trim()) {
      body.set('embed_url', submission.embed_url.trim())
      body.set('custom_fields[embed_url]', submission.embed_url.trim())
    }

    if (submission.gclid?.trim()) {
      body.set('paid_attribution[gclid]', submission.gclid.trim())
    }

    const url = `${ENDPOINT}/${formReactorId}?key=${apiKey}`
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body,
    })

    const bodyText = await res.text().catch(() => '')
    let parsed: {
      status?: string
      text?: string
      ref_id?: number
      trackback_id?: string
      message?: string
    } | null = null
    try {
      parsed = bodyText ? JSON.parse(bodyText) : null
    } catch {
      parsed = null
    }

    if (!res.ok || parsed?.status === 'error') {
      const err = bodyText.slice(0, 500) || res.statusText
      console.warn(`[ctm] FormReactor rejected (${res.status}):`, err)
      return { ok: false, error: err }
    }

    const trackbackId = parsed?.trackback_id || ''
    const sessionBound = Boolean(sid && trackbackId === sid)
    console.info(
      '[ctm] FormReactor accepted lead',
      email || phone,
      `ref=${parsed?.ref_id ?? ''}`,
      sid ? `sid=${sid}` : 'sid=MISSING',
      sessionBound ? 'session=BOUND' : `session=UNBOUND trackback=${trackbackId}`,
    )

    return {
      ok: true,
      refId: parsed?.ref_id,
      trackbackId,
      sessionBound,
    }
  } catch (err) {
    console.warn('[ctm] forward failed', err)
    return { ok: false, error: err instanceof Error ? err.message : 'forward failed' }
  }
}
