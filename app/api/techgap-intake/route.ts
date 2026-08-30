import { type NextRequest, NextResponse } from 'next/server'

export const runtime = 'nodejs'

/**
 * Server-side proxy for TechGap scanner leads.
 *
 * The browser POSTs the lead here; this route holds the portal API
 * credentials and forwards to the Syntecho portal's key-authenticated
 * `/api/v1/intake` endpoint. Secrets never reach the client.
 *
 * Graceful degradation: if the portal env vars are absent or the portal
 * returns a non-2xx (e.g. the endpoint isn't live yet), we log and still
 * return HTTP 200 so the thank-you page is never blocked on backend
 * availability. The payload is logged so nothing is lost during rollout.
 */
export async function POST(req: NextRequest) {
  let body: unknown
  try {
    body = await req.json()
  } catch {
    return NextResponse.json({ ok: false, error: 'invalid_json' }, { status: 400 })
  }

  // Minimal shape validation: require a contact channel.
  const contact = (body as { contact?: { email?: string; phone?: string } })?.contact
  const hasChannel = Boolean(contact?.email?.trim() || contact?.phone?.trim())
  if (!hasChannel) {
    return NextResponse.json({ ok: false, error: 'missing_contact' }, { status: 400 })
  }

  const url = process.env.SYNTECH_PORTAL_INTAKE_URL
  const apiKey = process.env.SYNTECH_PORTAL_API_KEY
  const apiSecret = process.env.SYNTECH_PORTAL_API_SECRET

  if (!url || !apiKey || !apiSecret) {
    console.log('[v0] techgap-intake: portal env not configured, queuing locally', {
      to: url ?? '(unset)',
      payload: body,
    })
    // Not an error to the user — the lead is captured in logs until the
    // portal endpoint + credentials are wired up.
    return NextResponse.json({ ok: true, queued: false })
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
      body: JSON.stringify(body),
    })

    if (!res.ok) {
      const text = await res.text().catch(() => '')
      console.log('[v0] techgap-intake: portal returned non-2xx', res.status, text.slice(0, 500))
      // Still 200 to the client so the results page completes.
      return NextResponse.json({ ok: true, queued: false, portalStatus: res.status })
    }

    return NextResponse.json({ ok: true, queued: true })
  } catch (err) {
    console.log('[v0] techgap-intake: forward failed', (err as Error).message)
    return NextResponse.json({ ok: true, queued: false })
  }
}
