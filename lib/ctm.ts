/**
 * CallTrackingMetrics (CTM) FormReactor — client-side submission helper.
 *
 * Sends leads straight from the browser to the CTM FormReactor endpoint as
 * multipart/form-data, bound to the visitor session via `visitor_sid` so CTM
 * fills Visitor Detail (source/referrer/landing/IP) and fires the GA4 log.
 *
 * Creds are read from NEXT_PUBLIC_* env (client-direct — see the integration
 * spec). When env is unset the helper no-ops so the app works without CTM.
 */

const ENDPOINT = 'https://api.calltrackingmetrics.com/api/v1/formreactor'

declare global {
  interface Window {
    __ctm?: { config?: { sid?: string } }
  }
}

export interface CtmSubmission {
  /** "First Last" — omitted if empty. */
  caller_name?: string
  /** Any format; stripped to digits before sending. */
  phone_number?: string
  /** Dial code without "+", e.g. "1" for US. Defaults to "1". */
  country_code?: string
  email?: string
  /** Human-readable summary shown in CTM's Message column. */
  message?: string
  /** Extra fields → custom_fields[key]. Empty values are skipped. */
  custom?: Record<string, string | number | null | undefined>
}

export type CtmResult =
  | { ok: true; skipped?: false }
  | { ok: false; skipped: true; reason: string }
  | { ok: false; skipped?: false; status?: number; error: string }

export function isCtmConfigured(): boolean {
  return Boolean(
    process.env.NEXT_PUBLIC_CTM_FORM_REACTOR_ID && process.env.NEXT_PUBLIC_CTM_API_KEY,
  )
}

/** Strip everything except digits (CTM wants raw digits, no formatting). */
export function digitsOnly(value: string | undefined | null): string {
  return (value ?? '').replace(/\D/g, '')
}

/**
 * Current visitor session id. Priority: live CTM tracker object, then the
 * __ctmid cookie fallback. The field name MUST be visitor_sid downstream.
 */
export function getCtmVisitorSid(): string | null {
  if (typeof window === 'undefined') return null

  const fromTracker = window.__ctm?.config?.sid
  if (fromTracker) return fromTracker

  const match = document.cookie.match(/(?:^|;\s*)__ctmid=([^;]+)/)
  return match ? decodeURIComponent(match[1]) : null
}

/**
 * Submit a lead to CTM FormReactor. Best-effort: never throws into the caller,
 * so a CTM hiccup can't break the form's own submit flow.
 */
export async function submitToCtm(data: CtmSubmission): Promise<CtmResult> {
  if (typeof window === 'undefined') {
    return { ok: false, skipped: true, reason: 'not-in-browser' }
  }

  const formReactorId = process.env.NEXT_PUBLIC_CTM_FORM_REACTOR_ID
  const apiKey = process.env.NEXT_PUBLIC_CTM_API_KEY
  if (!formReactorId || !apiKey) {
    // Scaffold mode — env not set yet. No-op quietly (dev hint only).
    if (process.env.NODE_ENV !== 'production') {
      console.info('[ctm] skipped: NEXT_PUBLIC_CTM_* env not configured')
    }
    return { ok: false, skipped: true, reason: 'not-configured' }
  }

  try {
    const payload = new FormData()

    if (data.caller_name?.trim()) payload.append('caller_name', data.caller_name.trim())

    const phone = digitsOnly(data.phone_number)
    if (phone) {
      payload.append('phone_number', phone)
      payload.append('country_code', (data.country_code || '1').replace('+', ''))
    }

    if (data.email?.trim()) payload.append('email', data.email.trim())
    if (data.message?.trim()) payload.append('message', data.message.trim())

    for (const [key, value] of Object.entries(data.custom || {})) {
      if (value !== null && value !== undefined && String(value).trim() !== '') {
        payload.append(`custom_fields[${key}]`, String(value))
      }
    }

    // Critical: bind to the visitor session for attribution + GA4 trigger.
    const sid = getCtmVisitorSid()
    if (sid) payload.append('visitor_sid', sid)

    // Do NOT set Content-Type manually — FormData sets the multipart boundary.
    const res = await fetch(`${ENDPOINT}/${formReactorId}?key=${apiKey}`, {
      method: 'POST',
      body: payload,
    })

    if (!res.ok) {
      console.warn(`[ctm] FormReactor returned ${res.status}`)
      return { ok: false, status: res.status, error: `CTM error: ${res.status}` }
    }
    return { ok: true }
  } catch (err) {
    console.warn('[ctm] submit failed', err)
    return { ok: false, error: err instanceof Error ? err.message : 'unknown' }
  }
}
