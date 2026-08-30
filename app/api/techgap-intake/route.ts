import { type NextRequest, NextResponse } from 'next/server'
import { sendToCtm } from '@/lib/ctm-server'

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

async function forwardToPortal(body: IntakeBody): Promise<{
  attempted: boolean
  ok: boolean
  detail?: string
}> {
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
      body: JSON.stringify(portalBody),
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
    } | null
    if (created && created.emailSent === false) {
      // Provisioned, but the "your report is ready" mail did not go out.
      console.warn('[techgap-intake] portal provisioned but email failed', created.clientId)
      return { attempted: true, ok: true, detail: 'provisioned, invite email failed' }
    }

    return { attempted: true, ok: true, detail: created?.clientId }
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

  // Both sinks get the same lead; neither blocks the other.
  const [ctm, portal] = await Promise.all([
    sendToCtm({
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
    }),
    forwardToPortal(body),
  ])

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

  console.info('[techgap-intake] lead delivered via', delivered.join('+'), email || phone)

  return NextResponse.json({
    ok: true,
    delivered,
    ctm: ctm.ok ? { refId: ctm.refId, sessionBound: ctm.sessionBound } : { error: ctm.error },
    portal: portal.attempted ? { ok: portal.ok, detail: portal.detail } : { skipped: true },
  })
}
