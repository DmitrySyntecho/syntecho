import { revalidateTag } from 'next/cache'
import { type NextRequest, NextResponse } from 'next/server'
import { createHmac } from 'crypto'

const SANITY_WEBHOOK_SECRET = process.env.SANITY_WEBHOOK_SECRET

/**
 * Verify the Sanity webhook signature.
 * Sanity sends the signature in the `sanity-webhook-signature` header
 * as a base64-encoded HMAC-SHA256 digest of the raw request body.
 */
async function isValidSignature(
  body: string,
  signature: string | null,
  secret: string
): Promise<boolean> {
  if (!signature) return false
  const hmac = createHmac('sha256', secret)
  hmac.update(body)
  const digest = hmac.digest('base64')
  return signature === digest
}

export async function POST(req: NextRequest) {
  // If secret is configured, validate the signature
  if (SANITY_WEBHOOK_SECRET) {
    const rawBody = await req.text()
    const signature = req.headers.get('sanity-webhook-signature')

    const valid = await isValidSignature(rawBody, signature, SANITY_WEBHOOK_SECRET)
    if (!valid) {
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
