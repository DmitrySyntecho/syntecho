/**
 * CallTrackingMetrics (CTM) — client-side bits.
 *
 * Default (SOP §6.1): browser POSTs multipart FormData straight to
 * NEXT_PUBLIC_CTM_FORM_URL with visitor_sid, so Session Data / GA4 attribution
 * bind correctly. Optional server proxy lives in lib/ctm-server.ts.
 */

declare global {
  interface Window {
    __ctm?: {
      config?: {
        sid?: string
        aid?: string
        host?: string
      }
      sid?: string
      main?: { scan?: () => void; runNow?: () => void }
      tracker?: { trackEvent?: (...args: unknown[]) => void; popQueue?: () => void }
    }
    ptTrackEvent?: (...args: unknown[]) => void
  }
}

/** Re-trigger CTM number swap (SPA navigations / late-rendered UI). */
export function rescanCtm(): void {
  if (typeof window === 'undefined') return
  try {
    const ctm = window.__ctm
    if (!ctm) return
    ctm.main?.scan?.()
    ctm.main?.runNow?.()
  } catch {
    // Tracker may not be loaded yet; ignore.
  }
}

/**
 * Flush CTM tracker queue on form submit (same pattern as CTM's CF7 plugin).
 */
export function notifyCtmFormSubmit(): void {
  if (typeof window === 'undefined') return
  try {
    window.ptTrackEvent?.('', '', 'form')
    window.__ctm?.tracker?.trackEvent?.('', '', 'form')
    window.__ctm?.tracker?.popQueue?.()
  } catch {
    // Tracker optional.
  }
}

/**
 * Explicit pageview beacon (same payload shape as CTM t.js popQueue → x.json).
 * popQueue alone is fire-and-forget; quote modals often POST FormReactor before
 * CTM indexes the visit → "No session data" in the UI.
 */
async function sendCtmPageview(sid: string): Promise<boolean> {
  if (typeof window === 'undefined') return false
  const cfg = window.__ctm?.config
  const host = cfg?.host
  const aid = cfg?.aid
  if (!host || !aid) return false

  try {
    const res = await fetch(`https://${host}/x.json`, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=UTF-8' },
      body: JSON.stringify({
        aid,
        ref: document.referrer || '',
        url: window.location.href,
        nums: [],
        sid,
        ga: {},
        t: document.title || '',
        evt: 'track',
      }),
      mode: 'cors',
      credentials: 'omit',
      keepalive: true,
    })
    return res.ok || res.status === 201
  } catch {
    return false
  }
}

/**
 * Wait for sid, record a pageview, then briefly settle before FormReactor.
 * Prefer an awaited x.json POST; fall back to tracker popQueue.
 */
export async function prepareCtmAttribution(options?: {
  timeoutMs?: number
  settleMs?: number
}): Promise<string | null> {
  const timeoutMs = options?.timeoutMs ?? 5000
  const settleMs = options?.settleMs ?? 800
  const visitorSid = await waitForCtmVisitorSid(timeoutMs)
  const sid = visitorSid ?? getCtmVisitorSid()

  if (sid) {
    const sent = await sendCtmPageview(sid)
    if (!sent) notifyCtmFormSubmit()
  } else {
    notifyCtmFormSubmit()
  }

  if (settleMs > 0) {
    await new Promise((resolve) => setTimeout(resolve, settleMs))
  }
  return getCtmVisitorSid() ?? sid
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
  /** Page URL where the form was submitted. */
  embed_url?: string | null
  /** Extra fields → custom_fields[key]. */
  custom?: Record<string, string | number | null | undefined>
  /** Visitor session id — required for Session Data (SOP §5.1). */
  visitor_sid?: string | null
  /** Optional paid click id. */
  gclid?: string | null
}

/** Current page URL for CTM embed_url attribution. Browser-only. */
export function getCtmEmbedUrl(): string | null {
  if (typeof window === 'undefined') return null
  return window.location.href
}

/**
 * Current visitor session id (SOP §5.1).
 * Priority: window.__ctm.config.sid → cookie __ctmid.
 */
export function getCtmVisitorSid(): string | null {
  if (typeof window === 'undefined') return null

  const fromConfig = window.__ctm?.config?.sid
  if (fromConfig) return String(fromConfig)

  const fromRoot = window.__ctm?.sid
  if (fromRoot) return String(fromRoot)

  // SOP regex uses capturing group for the prefix — match[2]. Ours uses
  // a non-capturing prefix so the sid is match[1].
  const match = document.cookie.match(/(?:^|;\s*)__ctmid=([^;]+)/)
  if (match?.[1]) return decodeURIComponent(match[1])

  return null
}

/** Wait for tracker sid (async script may not be ready on fast submit). */
export async function waitForCtmVisitorSid(timeoutMs = 2500): Promise<string | null> {
  const existing = getCtmVisitorSid()
  if (existing) return existing
  if (typeof window === 'undefined') return null

  const started = Date.now()
  return new Promise((resolve) => {
    const tick = () => {
      const sid = getCtmVisitorSid()
      if (sid) {
        resolve(sid)
        return
      }
      if (Date.now() - started >= timeoutMs) {
        resolve(null)
        return
      }
      setTimeout(tick, 100)
    }
    tick()
  })
}

export function withVisitorSid(submission: CtmSubmission): CtmSubmission {
  return {
    ...submission,
    visitor_sid: submission.visitor_sid ?? getCtmVisitorSid(),
    embed_url: submission.embed_url ?? getCtmEmbedUrl(),
  }
}

function digitsOnly(value: string | undefined | null): string {
  return (value ?? '').replace(/\D/g, '')
}

/** Build FormData for FormReactor REST API (SOP §5 / §6.1). */
export function buildCtmFormData(submission: CtmSubmission): FormData {
  const payload = new FormData()
  const name = submission.caller_name?.trim() || ''
  const email = submission.email?.trim() || ''
  let phone = digitsOnly(submission.phone_number)
  if (phone.length === 11 && phone.startsWith('1')) phone = phone.slice(1)

  if (name) payload.append('caller_name', name)
  if (email) payload.append('email', email)
  if (phone) {
    payload.append('phone_number', phone)
    payload.append('country_code', (submission.country_code || '1').replace('+', ''))
  }
  if (submission.message?.trim()) payload.append('message', submission.message.trim())

  // This FormReactor historically required these Field IDs (keep for compat).
  if (name) payload.append('custom_fields[client_full_name]', name)
  if (email) payload.append('custom_fields[client_email_address]', email)

  for (const [key, value] of Object.entries(submission.custom || {})) {
    if (value !== null && value !== undefined && String(value).trim() !== '') {
      payload.append(`custom_fields[${key}]`, String(value))
    }
  }

  if (submission.embed_url?.trim()) {
    payload.append('embed_url', submission.embed_url.trim())
    payload.append('custom_fields[embed_url]', submission.embed_url.trim())
  }

  if (submission.gclid?.trim()) {
    payload.append('paid_attribution[gclid]', submission.gclid.trim())
  }

  // CRITICAL (SOP §5.1): without visitor_sid the lead lands with empty Session Data.
  const sid = (submission.visitor_sid || getCtmVisitorSid() || '').trim()
  if (sid) payload.append('visitor_sid', sid)

  return payload
}

/**
 * Client-side direct POST to FormReactor (SOP §6.1) does NOT work for this
 * site: CTM returns 422 "invalid authenticity token" when Origin is
 * www.syntecho.com. Use server proxy (lib/ctm-server.ts / SOP §6.3) instead.
 *
 * Kept as an explicit no-op so forms always fall through to the API forwarder.
 */
export async function submitToCtm(_submission: CtmSubmission): Promise<boolean> {
  return false
}
