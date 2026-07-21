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
      config?: { sid?: string }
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
 * SOP §6.1 default — browser POSTs straight to FormReactor.
 * URL from NEXT_PUBLIC_CTM_FORM_URL, or /api/ctm-config (built from
 * CTM_FORM_REACTOR_ID + CTM_API_KEY already in Netlify).
 * Returns false if URL unset or CTM rejects; never throws.
 */
let cachedFormUrl: string | null | undefined

async function resolveCtmFormUrl(): Promise<string | null> {
  const fromEnv = process.env.NEXT_PUBLIC_CTM_FORM_URL?.trim()
  if (fromEnv) return fromEnv

  if (cachedFormUrl !== undefined) return cachedFormUrl

  try {
    const res = await fetch('/api/ctm-config', { method: 'GET' })
    if (!res.ok) {
      cachedFormUrl = null
      return null
    }
    const data = (await res.json()) as { url?: string | null }
    cachedFormUrl = data.url?.trim() || null
    return cachedFormUrl
  } catch {
    cachedFormUrl = null
    return null
  }
}

export async function submitToCtm(submission: CtmSubmission): Promise<boolean> {
  if (typeof window === 'undefined') return false

  const url = await resolveCtmFormUrl()
  if (!url) {
    console.warn('[ctm] FormReactor URL not configured — skipping client submit')
    return false
  }

  let phone = digitsOnly(submission.phone_number)
  if (phone.length === 11 && phone.startsWith('1')) phone = phone.slice(1)
  if (phone.length < 10) {
    console.warn('[ctm] skipped client submit: phone_number required')
    return false
  }

  const enriched = withVisitorSid(submission)
  if (!enriched.visitor_sid) {
    console.warn('[ctm] submitting without visitor_sid — Session Data will be empty')
  }

  notifyCtmFormSubmit()

  try {
    // Do NOT set Content-Type — browser sets multipart boundary.
    const res = await fetch(url, {
      method: 'POST',
      body: buildCtmFormData(enriched),
    })

    const bodyText = await res.text().catch(() => '')
    let parsed: { status?: string } | null = null
    try {
      parsed = bodyText ? JSON.parse(bodyText) : null
    } catch {
      parsed = null
    }

    if (!res.ok || parsed?.status === 'error') {
      console.warn('[ctm] FormReactor rejected:', res.status, bodyText.slice(0, 300))
      return false
    }

    console.info('[ctm] FormReactor accepted (client)', enriched.email || phone, {
      sid: enriched.visitor_sid || null,
    })
    return true
  } catch (err) {
    console.warn('[ctm] client submit failed', err)
    return false
  }
}
