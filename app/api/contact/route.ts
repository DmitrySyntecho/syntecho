import { NextRequest, NextResponse } from 'next/server'
import { sendToCtm } from '@/lib/ctm-server'

// Simple in-memory rate limiter (resets on cold start, fine for edge cases)
const rateLimitMap = new Map<string, { count: number; resetAt: number }>()

const RATE_LIMIT = 3        // max submissions
const RATE_WINDOW = 60_000  // per 60 seconds per IP

// Spam keywords to reject
const SPAM_KEYWORDS = [
  'casino', 'viagra', 'crypto', 'bitcoin', 'forex', 'loan offer',
  'make money fast', 'click here', 'free gift', 'winner',
]

function getIP(req: NextRequest): string {
  return (
    req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
    req.headers.get('x-real-ip') ||
    'unknown'
  )
}

function isRateLimited(ip: string): boolean {
  const now = Date.now()
  const entry = rateLimitMap.get(ip)

  if (!entry || now > entry.resetAt) {
    rateLimitMap.set(ip, { count: 1, resetAt: now + RATE_WINDOW })
    return false
  }

  if (entry.count >= RATE_LIMIT) return true

  entry.count += 1
  return false
}

function containsSpam(text: string): boolean {
  const lower = text.toLowerCase()
  return SPAM_KEYWORDS.some((kw) => lower.includes(kw))
}

export async function POST(req: NextRequest) {
  try {
    const ip = getIP(req)

    // Rate limit check
    if (isRateLimited(ip)) {
      return NextResponse.json(
        { error: 'Too many requests. Please try again later.' },
        { status: 429 }
      )
    }

    const body = await req.json()

    const {
      name,
      email,
      phone,
      company,
      message,
      honeypot,      // hidden field — bots fill this, humans don't
      submittedAt,   // client timestamp for timing check
    } = body

    // Honeypot — if filled, silently succeed (don't let bots know they failed)
    if (honeypot) {
      return NextResponse.json({ success: true })
    }

    // Timing check — only when client sent a real start timestamp. Measure from
    // first interaction (not page load) so legitimate quick fills still go to CTM.
    const started = Number(submittedAt)
    if (Number.isFinite(started) && started > 0) {
      const timeTaken = Date.now() - started
      if (timeTaken >= 0 && timeTaken < 1500) {
        console.info('[contact] silent reject: submitted too fast', timeTaken)
        return NextResponse.json({ success: true }) // silent reject
      }
    }

    // Required fields (phone is required — CTM FormReactor rejects leads without it)
    if (!name?.trim() || !email?.trim() || !message?.trim()) {
      return NextResponse.json(
        { error: 'Name, email, and message are required.' },
        { status: 400 }
      )
    }

    const phoneDigits = String(phone ?? '').replace(/\D/g, '')
    if (phoneDigits.length < 10) {
      return NextResponse.json(
        { error: 'Please enter a valid phone number.' },
        { status: 400 }
      )
    }

    // Basic email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: 'Please enter a valid email address.' },
        { status: 400 }
      )
    }

    // Spam content check
    const fullText = `${name} ${email} ${message} ${company ?? ''}`
    if (containsSpam(fullText)) {
      return NextResponse.json({ success: true }) // silent reject
    }

    // Forward to CTM FormReactor (only legit submissions reach here).
    // Merge top-level fields so CTM still gets name/email/phone if `ctm` is partial.
    await sendToCtm({
      ...(body.ctm && typeof body.ctm === 'object' ? body.ctm : {}),
      caller_name: body.ctm?.caller_name || name,
      email: body.ctm?.email || email,
      phone_number: body.ctm?.phone_number || phone,
      message: body.ctm?.message || message,
      custom: {
        ...(body.ctm?.custom && typeof body.ctm.custom === 'object' ? body.ctm.custom : {}),
        ...(company ? { company } : {}),
      },
    })

    // -------------------------------------------------------
    // Deliver the submission — integrate your CRM/email here
    // e.g. send to HubSpot, Notion, Slack webhook, etc.
    // -------------------------------------------------------
    console.log('[contact] New submission:', {
      name,
      email,
      phone: phone ?? null,
      company: company ?? null,
      message,
      ip,
      timestamp: new Date().toISOString(),
    })

    return NextResponse.json({ success: true })
  } catch (err) {
    console.error('[contact] Error:', err)
    return NextResponse.json(
      { error: 'Something went wrong. Please try again.' },
      { status: 500 }
    )
  }
}
