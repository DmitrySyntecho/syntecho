import 'server-only'
import type { CtmSubmission } from './ctm-client'

/**
 * CallTrackingMetrics (CTM) FormReactor — server-side forwarder (SOP §6.3).
 *
 * Browser-direct POST (§6.1) is rejected for www.syntecho.com with
 * 422 "invalid authenticity token", so we always proxy from the server.
 * The client still reads visitor_sid and sends it here — required for Session Data.
 */

const ENDPOINT = 'https://api.calltrackingmetrics.com/api/v1/formreactor'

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

export async function sendToCtm(submission: CtmSubmission | undefined | null): Promise<void> {
  if (!submission || typeof submission !== 'object') return

  const formReactorId = cleanEnv(process.env.CTM_FORM_REACTOR_ID)
  const apiKey = cleanEnv(process.env.CTM_API_KEY)
  if (!formReactorId || !apiKey) {
    console.warn('[ctm] skipped: CTM_FORM_REACTOR_ID / CTM_API_KEY not configured')
    return
  }

  let phone = digitsOnly(submission.phone_number)
  if (phone.length === 11 && phone.startsWith('1')) phone = phone.slice(1)
  if (phone.length < 10) {
    console.warn('[ctm] skipped: phone_number required (got', phone.length, 'digits)')
    return
  }

  const name = submission.caller_name?.trim() || ''
  const email = submission.email?.trim() || ''
  const sid = submission.visitor_sid ? String(submission.visitor_sid).trim() : ''

  try {
    const payload = new FormData()

    if (name) payload.append('caller_name', name)
    if (email) payload.append('email', email)

    payload.append('phone_number', phone)
    payload.append('country_code', (submission.country_code || '1').replace('+', ''))

    if (submission.message?.trim()) payload.append('message', submission.message.trim())

    // Required custom fields on this FormReactor.
    if (name) payload.append('custom_fields[client_full_name]', name)
    if (email) payload.append('custom_fields[client_email_address]', email)

    for (const [key, value] of Object.entries(submission.custom || {})) {
      if (value !== null && value !== undefined && String(value).trim() !== '') {
        payload.append(`custom_fields[${key}]`, String(value))
      }
    }

    if (sid) {
      payload.append('visitor_sid', sid)
    } else {
      console.warn('[ctm] FormReactor post without visitor_sid — Session Data will be empty')
    }

    if (submission.embed_url?.trim()) {
      payload.append('embed_url', submission.embed_url.trim())
      payload.append('custom_fields[embed_url]', submission.embed_url.trim())
    }

    if (submission.gclid?.trim()) {
      payload.append('paid_attribution[gclid]', submission.gclid.trim())
    }

    const url = `${ENDPOINT}/${formReactorId}?key=${apiKey}`
    const res = await fetch(url, { method: 'POST', body: payload })

    const bodyText = await res.text().catch(() => '')
    let parsed: {
      status?: string
      text?: string
      ref_id?: number
      trackback_id?: string
    } | null = null
    try {
      parsed = bodyText ? JSON.parse(bodyText) : null
    } catch {
      parsed = null
    }

    if (!res.ok || parsed?.status === 'error') {
      console.warn(
        `[ctm] FormReactor rejected (${res.status}):`,
        bodyText.slice(0, 500) || res.statusText,
      )
      return
    }

    // When visitor_sid binds, CTM echoes it as trackback_id (not trackback-…).
    const trackback = parsed?.trackback_id || ''
    const bound = Boolean(sid && trackback === sid)
    console.info(
      '[ctm] FormReactor accepted lead',
      email || phone,
      `ref=${parsed?.ref_id ?? ''}`,
      sid ? `sid=${sid}` : 'sid=MISSING',
      bound ? 'session=BOUND' : `session=UNBOUND trackback=${trackback}`,
    )
  } catch (err) {
    console.warn('[ctm] forward failed', err)
  }
}
