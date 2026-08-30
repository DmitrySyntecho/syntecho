import { type NextRequest, NextResponse } from 'next/server'
import { sendToCtm, type CtmSendResult } from '@/lib/ctm-server'

export const runtime = 'nodejs'

/**
 * Server-side sink for TechGap scanner leads.
 *
 * The lead is written to every configured destination:
 *
 *   1. CallTrackingMetrics FormReactor — the same pipeline every other form on
 *      the site uses (see app/api/forms/submit). This is the destination that
 *      actually works today, so the lead lands in CTM reporting and binds to
 *      the visitor session via visitor_sid.
 *   2. The Syntecho portal's key-authenticated intake endpoint, once
 *      SYNTECH_PORTAL_INTAKE_URL / _API_KEY / _API_SECRET are set. Credentials
 *      stay server-side and never reach the client.
 *
 * The response reports what actually happened. A lead that reached NO sink
 * returns 502 with `ok: false` — silently answering 200 hides lost leads,
 * which is exactly how the earlier version lost every submission it received.
 */

type Contact = { name?: string; email?: string; phone?: string }

type IntakeBody = {
  /**
   * 'contact' — the visitor has just handed over contacts (screen 2). Capture
   * them now so an abandoned questionnaire is still a lead.
   * 'complete' — the questionnaire is finished; the answers join the lead
   * created earlier. Absent means a single all-at-once submit.
   */
  stage?: 'contact' | 'complete'
  contact?: Contact
  business?: Record<string, unknown>
  assessment?: Record<string, unknown>
  meta?: Record<string, unknown>
}

const str = (v: unknown): string => (typeof v === 'string' ? v.trim() : '')

/** Human-readable digest for CTM's Message column. */
function buildMessage(body: IntakeBody): string {
  const b = body.business ?? {}
  const a = body.assessment ?? {}
  const parts = [
    `TechGap scan — ${str(b.website) || str(b.businessName) || 'no website given'}`,
    str(b.industry) && `Industry: ${str(b.industry)}`,
    str(b.teamSize) && `Team: ${str(b.teamSize)}`,
    str(a.crm) && `CRM: ${str(a.crm)}${str(a.crmOther) ? ` (${str(a.crmOther)})` : ''}`,
    str(a.accounting) &&
      `Accounting: ${str(a.accounting)}${str(a.accountingOther) ? ` (${str(a.accountingOther)})` : ''}`,
    Array.isArray(a.leadSources) && a.leadSources.length
      ? `Lead sources: ${a.leadSources.join(', ')}`
      : '',
    str(a.contactHandling) && `Contact handling: ${str(a.contactHandling)}`,
    str(a.manualWork) && `Manual work: ${str(a.manualWork)}`,
    str(a.visibility) && `Visibility: ${str(a.visibility)}`,
    str(a.priority) && `Priority: ${str(a.priority)}`,
    str(a.aiStatus) && `AI status: ${str(a.aiStatus)}`,
    str(a.monthlyVolume) && `Volume/mo: ${str(a.monthlyVolume)}`,
    str(a.jobValue) && `Job value: ${str(a.jobValue)}`,
  ].filter(Boolean)
  return parts.join('\n')
}

/** Trim to the portal's zod max lengths so a long answer can't 400 the call. */
const clamp = (v: string, max: number): string | undefined =>
  v ? v.slice(0, max) : undefined

/**
 * The portal's POST /api/v1/intake takes a flat contact plus a free-form
 * `data` bag; the scanner's payload is nested. Map it, and keep the whole
 * original submission in `data` — the portal stores it verbatim as a knowledge
 * doc, which is what feeds its onboarding business analysis.
 */
function buildPortalBody(body: IntakeBody) {
  const c = body.contact ?? {}
  const b = body.business ?? {}
  const meta = body.meta ?? {}

  return {
    email: str(c.email),
    name: clamp(str(c.name), 120),
    company: clamp(str(b.businessName), 160),
    website: clamp(str(b.website), 300),
    phone: clamp(str(c.phone).replace(/\D/g, ''), 40),
    timezone: clamp(str(meta.timezone), 64),
    data: {
      source: 'techgap-scanner',
      business: body.business ?? {},
      assessment: body.assessment ?? {},
      meta: body.meta ?? {},
    },
  }
}

type PortalResult = {
  attempted: boolean
  ok: boolean
  detail?: string
  resumeToken?: string
}

function portalCreds(): { url: string; apiKey: string; apiSecret: string } | null {
  const url = process.env.SYNTECH_PORTAL_INTAKE_URL
  const apiKey = process.env.SYNTECH_PORTAL_API_KEY
  const apiSecret = process.env.SYNTECH_PORTAL_API_SECRET
  if (!url || !apiKey || !apiSecret) return null
  return { url, apiKey, apiSecret }
}

function portalHeaders(apiKey: string, apiSecret: string): Record<string, string> {
  return {
    'Content-Type': 'application/json',
    'X-Api-Key': apiKey,
    'X-Api-Secret': apiSecret,
    Authorization: `Basic ${Buffer.from(`${apiKey}:${apiSecret}`).toString('base64')}`,
  }
}

/**
 * Hand the finished questionnaire to a lead the portal already has. Returns
 * null when there is no such lead, so the caller can fall back to creating one
 * (the early capture can fail — offline, ad blocker, portal hiccup).
 */
async function patchPortal(body: IntakeBody): Promise<PortalResult | null> {
  const creds = portalCreds()
  if (!creds) return { attempted: false, ok: false, detail: 'portal env not configured' }

  const email = str(body.contact?.email)
  if (!email) return { attempted: false, ok: false, detail: 'no email — portal requires one' }

  try {
    const res = await fetch(creds.url, {
      method: 'PATCH',
      headers: portalHeaders(creds.apiKey, creds.apiSecret),
      body: JSON.stringify({
        email,
        data: {
          source: 'techgap-scanner',
          contact: body.contact ?? {},
          business: body.business ?? {},
          assessment: body.assessment ?? {},
          meta: body.meta ?? {},
        },
      }),
    })

    if (res.status === 404) return null // no lead yet — caller creates one

    if (!res.ok) {
      const text = await res.text().catch(() => '')
      console.error('[techgap-intake] portal PATCH rejected', res.status, text.slice(0, 500))
      return { attempted: true, ok: false, detail: `portal PATCH ${res.status}` }
    }

    return { attempted: true, ok: true, detail: 'questionnaire attached' }
  } catch (err) {
    console.error('[techgap-intake] portal PATCH failed', (err as Error).message)
    return { attempted: true, ok: false, detail: 'portal unreachable' }
  }
}

async function forwardToPortal(body: IntakeBody, complete: boolean): Promise<PortalResult> {
  const url = process.env.SYNTECH_PORTAL_INTAKE_URL
  const apiKey = process.env.SYNTECH_PORTAL_API_KEY
  const apiSecret = process.env.SYNTECH_PORTAL_API_SECRET

  if (!url || !apiKey || !apiSecret) {
    return { attempted: false, ok: false, detail: 'portal env not configured' }
  }

  const portalBody = buildPortalBody(body)

  // The portal provisions a portal user keyed by email, so it cannot accept a
  // phone-only lead. CTM still takes those.
  if (!portalBody.email) {
    return { attempted: false, ok: false, detail: 'no email — portal requires one' }
  }

  try {
    const res = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-Api-Key': apiKey,
        'X-Api-Secret': apiSecret,
        Authorization: `Basic ${Buffer.from(`${apiKey}:${apiSecret}`).toString('base64')}`,
      },
      body: JSON.stringify({ ...portalBody, complete }),
    })

    // 409 = a portal user with this email already exists. The lead is already
    // in the portal, so this is a returning visitor, not a delivery failure.
    if (res.status === 409) {
      console.info('[techgap-intake] portal: lead already exists', portalBody.email)
      return { attempted: true, ok: true, detail: 'already exists' }
    }

    if (!res.ok) {
      const text = await res.text().catch(() => '')
      console.error('[techgap-intake] portal rejected', res.status, text.slice(0, 500))
      return { attempted: true, ok: false, detail: `portal ${res.status}` }
    }

    const created = (await res.json().catch(() => null)) as {
      clientId?: string
      emailSent?: boolean
      resumeToken?: string
    } | null
    return { attempted: true, ok: true, detail: created?.clientId, resumeToken: created?.resumeToken }
  } catch (err) {
    console.error('[techgap-intake] portal forward failed', (err as Error).message)
    return { attempted: true, ok: false, detail: 'portal unreachable' }
  }
}

export async function POST(req: NextRequest) {
  let body: IntakeBody
  try {
    body = (await req.json()) as IntakeBody
  } catch {
    return NextResponse.json({ ok: false, error: 'invalid_json' }, { status: 400 })
  }

  const contact = body?.contact ?? {}
  const name = str(contact.name)
  const email = str(contact.email)
  const phone = str(contact.phone)

  if (!email && !phone) {
    return NextResponse.json({ ok: false, error: 'missing_contact' }, { status: 400 })
  }

  const meta = body?.meta ?? {}
  const business = body?.business ?? {}
  const assessment = body?.assessment ?? {}
  const stage = body?.stage ?? 'complete'

  // CTM takes the lead exactly once, when contacts first arrive — one lead per
  // person in reporting, and nothing lost when the questionnaire is abandoned.
  // The finishing call only tops up the portal, which is where the report is
  // built. When the early call never landed, the finishing call covers for it.
  const earlyCaptured = meta.earlyCaptured === true
  const sendCtm = stage === 'contact' || !earlyCaptured

  const ctmPromise: Promise<CtmSendResult> = sendCtm
    ? sendToCtm({
      caller_name: name,
      email,
      phone_number: phone,
      message: buildMessage(body),
      visitor_sid: str(meta.visitorSid) || null,
      embed_url: str(meta.embedUrl) || null,
      custom: {
        lead_source: 'techgap-scanner',
        website: str(business.website),
        business_name: str(business.businessName),
        city: str(business.city),
        industry: str(business.industry),
        team_size: str(business.teamSize),
        crm: str(assessment.crm),
        accounting: str(assessment.accounting),
        priority: str(assessment.priority),
        monthly_volume: str(assessment.monthlyVolume),
        job_value: str(assessment.jobValue),
        card_src: str(meta.cardSrc),
      },
      })
    : Promise.resolve({ ok: false, error: 'skipped — captured at contact step' })

  // 'complete' tops up the lead created at the contact step; if the portal has
  // no such lead (early call failed), fall back to creating it outright.
  const portalPromise: Promise<PortalResult> =
    stage === 'complete'
      ? patchPortal(body).then((r) => r ?? forwardToPortal(body, true))
      : forwardToPortal(body, false)

  const [ctm, portal] = await Promise.all([ctmPromise, portalPromise])

  const delivered: string[] = []
  if (ctm.ok) delivered.push('ctm')
  if (portal.ok) delivered.push('portal')

  if (delivered.length === 0) {
    // Nothing accepted the lead. Log the whole payload so it is at least
    // recoverable from the deploy logs, and tell the caller the truth.
    console.error('[techgap-intake] LEAD NOT DELIVERED', {
      ctm: ctm.error ?? 'failed',
      portal: portal.detail ?? 'failed',
      payload: body,
    })
    return NextResponse.json(
      {
        ok: false,
        error: 'not_delivered',
        ctm: ctm.error ?? 'failed',
        portal: portal.detail ?? 'failed',
      },
      { status: 502 },
    )
  }

  if (!ctm.ok) console.warn('[techgap-intake] CTM leg failed:', ctm.error)
  if (portal.attempted && !portal.ok) {
    console.warn('[techgap-intake] portal leg failed:', portal.detail)
  }

  console.info(
    `[techgap-intake] ${stage} lead delivered via`,
    delivered.join('+'),
    email || phone,
  )

  return NextResponse.json({
    ok: true,
    stage,
    delivered,
    // The site stores this and puts it behind the "finish it any time" link.
    resumeToken: portal.resumeToken,
    ctm: ctm.ok ? { refId: ctm.refId, sessionBound: ctm.sessionBound } : { error: ctm.error },
    portal: portal.attempted ? { ok: portal.ok, detail: portal.detail } : { skipped: true },
  })
}
