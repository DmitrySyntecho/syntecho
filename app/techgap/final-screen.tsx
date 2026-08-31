'use client'

import { useEffect, useState } from 'react'
import { Check, MessageCircleWarning, PhoneCall, ArrowRight, UserPlus } from 'lucide-react'
import MuxPlayer from '@mux/mux-player-react'
import { Answers, VALUE_STACK, VALUE_STACK_TOTAL } from './data'

const BOOKING_URL =
  process.env.NEXT_PUBLIC_TECHGAP_BOOKING_URL || 'https://calendar.app.google/rt5HSEGaVmSXF5X67'
const VCARD_URL = process.env.NEXT_PUBLIC_TECHGAP_VCARD_URL || ''

/* Same clip as the home hero. */
const MUX_PLAYBACK_ID = '02US7f7KvjI00O9mdLK3u9WkSWLib3YLzp8gInDJQdaOw'
const VIDEO_POSTER = `https://image.mux.com/${MUX_PLAYBACK_ID}/thumbnail.webp?width=1280&time=2`

/* Testimonial: the same clip, cued to where Marc LoPresti (CEO of Market
   Rebellion) talks about us (1:40 = 100s). Poster grabbed from that moment. */
const TESTIMONIAL_START = 100
const TESTIMONIAL_POSTER = `https://image.mux.com/${MUX_PLAYBACK_ID}/thumbnail.webp?width=1280&time=${TESTIMONIAL_START}`

/* Fallback vCard so "Save My Contact" always works before a real
   NEXT_PUBLIC_TECHGAP_VCARD_URL is configured. */
const FALLBACK_VCARD = [
  'BEGIN:VCARD',
  'VERSION:3.0',
  'FN:Igor · Syntecho',
  'ORG:Syntecho',
  'TITLE:Founder',
  'URL:https://syntecho.com',
  'EMAIL:hello@syntecho.com',
  'END:VCARD',
].join('\n')

const usd = (n: number) => `$${n.toLocaleString('en-US')}`

/* ── Final handoff (Copy v2 FINAL) ──────────────────────────────────────────
   No findings counts, no checkpoint counters, no live-scan claims. The
   analysis is async; this screen's job is honest reassurance + the single
   booking CTA. ── */
export function FinalScreen({
  answers,
  onRestart,
}: {
  answers: Answers
  onRestart: () => void
}) {
  const [contactSaved, setContactSaved] = useState(false)

  // Reflect a Save that happened on the Card Page (Saved ✓).
  useEffect(() => {
    try {
      setContactSaved(localStorage.getItem('techgap_contact_saved') === '1')
    } catch {}
  }, [])

  const email = answers.email?.trim() || 'your inbox'

  const saveContact = () => {
    if (VCARD_URL) {
      window.open(VCARD_URL, '_blank', 'noopener,noreferrer')
    } else {
      const blob = new Blob([FALLBACK_VCARD], { type: 'text/vcard' })
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = 'Syntecho.vcf'
      document.body.appendChild(a)
      a.click()
      a.remove()
      setTimeout(() => URL.revokeObjectURL(url), 1000)
    }
    try {
      localStorage.setItem('techgap_contact_saved', '1')
    } catch {}
    setContactSaved(true)
  }

  const openBooking = () => {
    if (!BOOKING_URL) return
    if (typeof window !== 'undefined' && window.self !== window.top) {
      window.open(BOOKING_URL, '_blank', 'noopener,noreferrer')
    } else {
      window.location.href = BOOKING_URL
    }
  }

  return (
    <main className="techgap">
      <div className="tg-backdrop" aria-hidden>
        <div className="tg-grid-bg" />
        <div className="tg-aurora" />
      </div>
      <div
        style={{
          position: 'relative',
          zIndex: 1,
          minHeight: '100%',
          maxWidth: 480,
          margin: '0 auto',
          display: 'flex',
          flexDirection: 'column',
          padding: '2.75rem 1.15rem 2.5rem',
          gap: '1.5rem',
        }}
      >
        {/* 1 ─ Honest handoff */}
        <section className="tg-enter" style={{ textAlign: 'center' }}>
          <div
            className="tg-mono"
            style={{
              fontSize: '0.72rem',
              letterSpacing: '0.18em',
              textTransform: 'uppercase',
              color: 'var(--tg-accent)',
              marginBottom: '0.7rem',
            }}
          >
            Got it
          </div>
          <h1
            style={{
              margin: 0,
              fontSize: 'clamp(1.9rem, 6vw, 2.4rem)',
              lineHeight: 1.14,
              fontWeight: 800,
              letterSpacing: '-0.02em',
              color: 'var(--tg-text)',
              textWrap: 'balance',
            }}
          >
            Your report is <span className="tg-headline-accent">being built.</span>
          </h1>
        </section>

        {/* 2 ─ Founder video message */}
        <section
          className="tg-enter"
          style={{
            borderRadius: 16,
            overflow: 'hidden',
            border: '1px solid var(--tg-border)',
            background: 'var(--tg-surface)',
            boxShadow: '0 0 40px var(--tg-accent-glow)',
          }}
        >
          <MuxPlayer
            playbackId={MUX_PLAYBACK_ID}
            streamType="on-demand"
            accentColor="#7c3aed"
            poster={VIDEO_POSTER}
            autoPlay="muted"
            style={{ width: '100%', aspectRatio: '16 / 9', display: 'block' }}
          />
        </section>

        {/* 3 ─ What happens next */}
        <section
          className="tg-enter"
          style={{
            border: '1px solid var(--tg-border)',
            borderRadius: 16,
            padding: '0.6rem 1.1rem',
            background: 'var(--tg-surface)',
          }}
        >
          <div className="tg-step">
            <Check size={18} className="tg-step__icon" />
            <span>
              <span className="tg-b">Report in your inbox within one business day</span> — sent to {email}. We go through your answers personally first.
            </span>
          </div>
          <div className="tg-step">
            <MessageCircleWarning size={18} className="tg-step__icon" />
            <span>
              Nothing within a business day? Check spam — then call us, that means{' '}
              <span className="tg-em">our own system has a gap.</span>
            </span>
          </div>
          <div className="tg-step">
            <PhoneCall size={18} className="tg-step__icon" />
            <span>One call — only if you book it yourself.</span>
          </div>
        </section>

        {/* 3 ─ Value stack (only prices on the page; market cost, struck through) */}
        <section
          className="tg-enter"
          style={{
            border: '1px solid var(--tg-border)',
            borderRadius: 16,
            padding: '1.1rem 1.15rem',
            background: 'var(--tg-surface)',
          }}
        >
          <div
            className="tg-mono"
            style={{
              fontSize: '0.7rem',
              letterSpacing: '0.16em',
              textTransform: 'uppercase',
              color: 'var(--tg-faint)',
              marginBottom: '0.6rem',
            }}
          >
            What&apos;s in your report
          </div>
          {VALUE_STACK.map((row) => (
            <div key={row.label} className="tg-vstack-row">
              <span className="tg-vstack-label">{row.label}</span>
              <span className="tg-strike">{usd(row.price)}</span>
            </div>
          ))}
          <div className="tg-vstack-total">
            <span style={{ color: 'var(--tg-muted)', fontWeight: 600 }}>
              Total <span className="tg-strike">{usd(VALUE_STACK_TOTAL)}</span>
            </span>
            <span className="tg-free">Yours free, in under an hour</span>
          </div>
          <p
            style={{
              margin: '0.7rem 0 0',
              fontStyle: 'italic',
              fontSize: '0.88rem',
              lineHeight: 1.5,
              color: 'var(--tg-muted)',
            }}
          >
            Consultants deliver this in <span className="tg-b">30–45 days</span>.
          </p>
        </section>

        {/* 3b ─ Testimonials: Marco, in his own words */}
        <section className="tg-enter" style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          <div>
            <div
              className="tg-mono"
              style={{
                fontSize: '0.7rem',
                letterSpacing: '0.16em',
                textTransform: 'uppercase',
                color: 'var(--tg-faint)',
                marginBottom: '0.35rem',
              }}
            >
              See what our clients say
            </div>
            <h2
              style={{
                margin: 0,
                fontSize: 'clamp(1.15rem, 4.5vw, 1.4rem)',
                lineHeight: 1.25,
                fontWeight: 700,
                letterSpacing: '-0.01em',
                color: 'var(--tg-text)',
                textWrap: 'balance',
              }}
            >
              Don&apos;t take our word for it — <span className="tg-em">hear Marc.</span>
            </h2>
          </div>
          <div
            style={{
              borderRadius: 16,
              overflow: 'hidden',
              border: '1px solid var(--tg-border)',
              background: 'var(--tg-surface)',
              boxShadow: '0 0 40px var(--tg-accent-glow)',
            }}
          >
            <MuxPlayer
              playbackId={MUX_PLAYBACK_ID}
              streamType="on-demand"
              accentColor="#7c3aed"
              poster={TESTIMONIAL_POSTER}
              startTime={TESTIMONIAL_START}
              preload="metadata"
              style={{ width: '100%', aspectRatio: '16 / 9', display: 'block' }}
            />
          </div>
          <p
            style={{
              margin: 0,
              fontSize: '0.82rem',
              lineHeight: 1.5,
              color: 'var(--tg-faint)',
            }}
          >
Marc LoPresti, CEO of Market Rebellion — on working with Syntecho.
          </p>
        </section>

        {/* 4 ─ Single accent CTA */}
        <section style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          <button
            className="tg-btn"
            onClick={openBooking}
            disabled={!BOOKING_URL}
            title={BOOKING_URL ? undefined : 'Booking link coming soon'}
          >
            Book My Report Review <ArrowRight size={18} />
          </button>

          <p
            style={{
              margin: '0.1rem 0 0.3rem',
              fontSize: '0.9rem',
              lineHeight: 1.55,
              color: 'var(--tg-muted)',
              textWrap: 'pretty',
            }}
          >
            15 minutes with our team. We&apos;ll walk through your report together — what we
            found, what it&apos;s costing you, and if you want, what a fix would take.{' '}
            <span className="tg-em">We&apos;ve already done the homework.</span>
          </p>

          <button
            className="tg-btn tg-btn--ghost"
            onClick={saveContact}
            disabled={contactSaved}
            style={{ opacity: contactSaved ? 0.7 : 1 }}
          >
            {contactSaved ? (
              <>
                <Check size={18} /> Saved
              </>
            ) : (
              <>
                <UserPlus size={18} /> Save My Contact
              </>
            )}
          </button>

          <button
            onClick={onRestart}
            style={{
              background: 'transparent',
              border: 'none',
              color: 'var(--tg-faint)',
              fontSize: '0.82rem',
              cursor: 'pointer',
              padding: '0.3rem',
              marginTop: '0.2rem',
            }}
          >
            Start over
          </button>
        </section>
      </div>
    </main>
  )
}
