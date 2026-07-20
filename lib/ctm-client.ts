/**
 * CallTrackingMetrics (CTM) — client-side bits.
 *
 * The only thing that MUST run in the browser is reading the visitor session id.
 * Forms build a CtmSubmission (incl. visitor_sid) and send it to our own API
 * routes, which forward it to CTM server-side with the secret key. See
 * lib/ctm-server.ts and the integration spec.
 */

declare global {
  interface Window {
    __ctm?: {
      config?: { sid?: string }
      main?: { scan?: () => void; runNow?: () => void }
    }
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

export interface CtmSubmission {
  /** "First Last" — omitted if empty. */
  caller_name?: string
  /** Any format; server strips to digits before sending. */
  phone_number?: string
  /** Dial code without "+", e.g. "1" for US. Server defaults to "1". */
  country_code?: string
  email?: string
  /** Human-readable summary shown in CTM's Message column. */
  message?: string
  /** Page URL where the form was submitted (like prime-site embed_url). */
  embed_url?: string | null
  /** Extra fields → custom_fields[key]. Empty values are skipped server-side. */
  custom?: Record<string, string | number | null | undefined>
  /** Visitor session id (read client-side via getCtmVisitorSid). */
  visitor_sid?: string | null
}

/** Current page URL for CTM embed_url attribution. Browser-only. */
export function getCtmEmbedUrl(): string | null {
  if (typeof window === 'undefined') return null
  return window.location.href
}

/**
 * Current visitor session id. Priority: live CTM tracker object, then the
 * __ctmid cookie fallback. Must be read in the browser.
 */
export function getCtmVisitorSid(): string | null {
  if (typeof window === 'undefined') return null

  const fromTracker = window.__ctm?.config?.sid
  if (fromTracker) return fromTracker

  const match = document.cookie.match(/(?:^|;\s*)__ctmid=([^;]+)/)
  return match ? decodeURIComponent(match[1]) : null
}

/** Convenience: attach visitor_sid + embed_url from the current browser context. */
export function withVisitorSid(submission: CtmSubmission): CtmSubmission {
  return {
    ...submission,
    visitor_sid: getCtmVisitorSid(),
    embed_url: submission.embed_url ?? getCtmEmbedUrl(),
  }
}
