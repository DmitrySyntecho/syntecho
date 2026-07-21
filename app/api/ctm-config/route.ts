import { NextResponse } from 'next/server'

/**
 * Public FormReactor URL for SOP §6.1 client-side submit.
 * Per-form key is intentionally exposable (scoped to one form — see CTM SOP §4).
 * Prefer NEXT_PUBLIC_CTM_FORM_URL; otherwise build from server env already in Netlify.
 */
export async function GET() {
  const direct = process.env.NEXT_PUBLIC_CTM_FORM_URL?.trim()
  if (direct) {
    return NextResponse.json({ url: direct })
  }

  const id = process.env.CTM_FORM_REACTOR_ID?.trim()
  const key = process.env.CTM_API_KEY?.trim()
  if (!id || !key) {
    return NextResponse.json({ url: null })
  }

  return NextResponse.json({
    url: `https://api.calltrackingmetrics.com/api/v1/formreactor/${id}?key=${key}`,
  })
}
