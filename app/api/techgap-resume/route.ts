import { type NextRequest, NextResponse } from 'next/server'

export const runtime = 'nodejs'

/**
 * Proxy for the portal's resume lookup, behind the "finish it any time" link
 * in the receipt email. Server-side so the portal host stays off the client
 * and the browser makes a same-origin call.
 */
export async function GET(req: NextRequest) {
  const token = req.nextUrl.searchParams.get('token')?.trim()
  if (!token || token.length < 24) {
    return NextResponse.json({ ok: false, error: 'bad_token' }, { status: 400 })
  }

  const intakeUrl = process.env.SYNTECH_PORTAL_INTAKE_URL
  if (!intakeUrl) {
    return NextResponse.json({ ok: false, error: 'not_configured' }, { status: 503 })
  }

  try {
    const res = await fetch(`${intakeUrl}/resume?token=${encodeURIComponent(token)}`, {
      cache: 'no-store',
    })
    if (!res.ok) {
      return NextResponse.json({ ok: false, error: 'unknown_token' }, { status: res.status })
    }
    const data = await res.json()
    return NextResponse.json({ ok: true, ...data }, { headers: { 'Cache-Control': 'no-store' } })
  } catch (err) {
    console.error('[techgap-resume] lookup failed', (err as Error).message)
    return NextResponse.json({ ok: false, error: 'unreachable' }, { status: 502 })
  }
}
