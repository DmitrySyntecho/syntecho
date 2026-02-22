import { revalidateTag } from 'next/cache'
import { type NextRequest, NextResponse } from 'next/server'
import { isValidSignature, SIGNATURE_HEADER_NAME } from '@sanity/webhook'

const SANITY_WEBHOOK_SECRET = process.env.SANITY_WEBHOOK_SECRET

export async function POST(req: NextRequest) {
  // Read the raw body as text (required for signature verification)
  const body = await req.text()

  // If secret is configured, validate the signature
  if (SANITY_WEBHOOK_SECRET) {
    const signature = req.headers.get(SIGNATURE_HEADER_NAME) ?? ''

    if (!isValidSignature(body, signature, SANITY_WEBHOOK_SECRET.trim())) {
      return NextResponse.json({ message: 'Invalid signature' }, { status: 401 })
    }
  }

  try {
    // Revalidate all pages that depend on the 'posts' tag
    revalidateTag('posts')

    return NextResponse.json({
      revalidated: true,
      now: Date.now(),
    })
  } catch (err) {
    return NextResponse.json(
      { message: 'Error revalidating', error: String(err) },
      { status: 500 }
    )
  }
}
