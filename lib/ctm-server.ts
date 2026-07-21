import 'server-only'
import type { CtmSubmission } from './ctm-client'

/**
 * CallTrackingMetrics (CTM) FormReactor — server-side forwarder.
 *
 * Receives a CtmSubmission (built client-side, incl. visitor_sid) and POSTs it
 * to CTM as multipart/form-data using the SECRET key from server-only env, so
 * the key never reaches the browser. Attribution still resolves because CTM
 * binds the lead to the visitor session by visitor_sid.
 *
 * This account's FormReactor requires custom fields client_full_name and
 * client_email_address (in addition to the standard phone_number).
 *
 * Best-effort: never throws — a CTM failure must not break the API response.
 */

const ENDPOINT = 'https://api.calltrackingmetrics.com/api/v1/formreactor'

function digitsOnly(value: string | undefined | null): string {
  return (value ?? '').replace(/\D/g, '')
}

export function isCtmConfigured(): boolean {
  return Boolean(process.env.CTM_FORM_REACTOR_ID && process.env.CTM_API_KEY)
}

export async function sendToCtm(submission: CtmSubmission | undefined | null): Promise<void> {
  if (!submission || typeof submission !== 'object') return

  const formReactorId = process.env.CTM_FORM_REACTOR_ID?.trim()
  const apiKey = process.env.CTM_API_KEY?.trim()
  if (!formReactorId || !apiKey) {
    console.warn('[ctm] skipped: CTM_FORM_REACTOR_ID / CTM_API_KEY not configured')
    return
  }

  // CTM FormReactor always requires phone_number — posts without it are rejected.
  let phone = digitsOnly(submission.phone_number)
  // Strip leading US country code if the user typed 11 digits (1XXXXXXXXXX).
  if (phone.length === 11 && phone.startsWith('1')) phone = phone.slice(1)
  if (phone.length < 10) {
    console.warn('[ctm] skipped: phone_number required (got', phone.length, 'digits)')
    return
  }

  const name = submission.caller_name?.trim() || ''
  const email = submission.email?.trim() || ''

  try {
    const payload = new FormData()

    if (name) payload.append('caller_name', name)
    if (email) payload.append('email', email)

    payload.append('phone_number', phone)
    payload.append('country_code', (submission.country_code || '1').replace('+', ''))

    if (submission.message?.trim()) payload.append('message', submission.message.trim())

    // Required custom fields on this FormReactor (verified against CTM API).
    if (name) payload.append('custom_fields[client_full_name]', name)
    if (email) payload.append('custom_fields[client_email_address]', email)

    for (const [key, value] of Object.entries(submission.custom || {})) {
      if (value !== null && value !== undefined && String(value).trim() !== '') {
        payload.append(`custom_fields[${key}]`, String(value))
      }
    }

    // Critical: bind to the visitor session for attribution + Session Data.
    const sid = submission.visitor_sid ? String(submission.visitor_sid).trim() : ''
    if (sid) {
      payload.append('visitor_sid', sid)
    } else {
      console.warn('[ctm] FormReactor post without visitor_sid — Session Data will be empty')
    }

    // Page URL where the lead came from (same as prime-site).
    if (submission.embed_url?.trim()) {
      payload.append('embed_url', submission.embed_url.trim())
      payload.append('custom_fields[embed_url]', submission.embed_url.trim())
    }

    // Do NOT set Content-Type manually — FormData sets the multipart boundary.
    const url = `${ENDPOINT}/${formReactorId}?key=${apiKey}`
    const res = await fetch(url, {
      method: 'POST',
      body: payload,
    })

    const bodyText = await res.text().catch(() => '')
    let parsed: { status?: string; text?: string; ref_id?: number } | null = null
    try {
      parsed = bodyText ? JSON.parse(bodyText) : null
    } catch {
      parsed = null
    }

    // CTM often returns HTTP 200 with { status: "error", ... } — check the body.
    if (!res.ok || parsed?.status === 'error') {
      console.warn(
        `[ctm] FormReactor rejected (${res.status}):`,
        bodyText.slice(0, 500) || res.statusText,
      )
      return
    }

    console.info(
      '[ctm] FormReactor accepted lead',
      email || phone,
      parsed?.ref_id ?? '',
      sid ? `sid=${sid}` : 'sid=MISSING',
    )
  } catch (err) {
    console.warn('[ctm] forward failed', err)
  }
}
