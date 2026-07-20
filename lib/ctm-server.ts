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

  const formReactorId = process.env.CTM_FORM_REACTOR_ID
  const apiKey = process.env.CTM_API_KEY
  if (!formReactorId || !apiKey) {
    console.warn('[ctm] skipped: CTM_FORM_REACTOR_ID / CTM_API_KEY not configured')
    return
  }

  // CTM FormReactor always requires phone_number — posts without it are rejected.
  const phone = digitsOnly(submission.phone_number)
  if (phone.length < 10) {
    console.warn('[ctm] skipped: phone_number required (got', phone.length, 'digits)')
    return
  }

  try {
    const payload = new FormData()

    if (submission.caller_name?.trim()) payload.append('caller_name', submission.caller_name.trim())

    payload.append('phone_number', phone)
    payload.append('country_code', (submission.country_code || '1').replace('+', ''))

    if (submission.email?.trim()) payload.append('email', submission.email.trim())
    if (submission.message?.trim()) payload.append('message', submission.message.trim())

    for (const [key, value] of Object.entries(submission.custom || {})) {
      if (value !== null && value !== undefined && String(value).trim() !== '') {
        payload.append(`custom_fields[${key}]`, String(value))
      }
    }

    // Critical: bind to the visitor session for attribution + GA4 trigger.
    if (submission.visitor_sid) payload.append('visitor_sid', submission.visitor_sid)

    // Do NOT set Content-Type manually — FormData sets the multipart boundary.
    const url = `${ENDPOINT}/${formReactorId}?key=${apiKey}`
    const res = await fetch(url, {
      method: 'POST',
      body: payload,
    })

    if (!res.ok) {
      const body = await res.text().catch(() => '')
      console.warn(`[ctm] FormReactor returned ${res.status}:`, body.slice(0, 500))
      return
    }

    console.info('[ctm] FormReactor accepted lead', submission.email || phone)
  } catch (err) {
    console.warn('[ctm] forward failed', err)
  }
}
