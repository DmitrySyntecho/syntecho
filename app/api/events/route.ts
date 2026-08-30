import { NextResponse } from 'next/server'

/* Lightweight event sink for the card page (contact_saved, scan_click, …).
   Stubbed for now — logs server-side; swap for a real analytics/DB write later. */
export async function POST(req: Request) {
  try {
    const body = await req.json().catch(() => ({}))
    const { event, src } = body ?? {}
    console.log('[v0] card event', { event: event ?? 'unknown', src: src ?? null, at: Date.now() })
  } catch (e) {
    console.log('[v0] card event error', (e as Error)?.message)
  }
  return NextResponse.json({ ok: true })
}
