'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import { Check, UserPlus, ArrowRight, Clock } from 'lucide-react'

/* ── Card Page — the QR/business-card front door.
   Two jobs only: (1) drop Igor's contact into the phone in one tap,
   (2) plant one quiet bridge to the free business scan. Nothing else. ── */
export function CardClient() {
  const [contactSaved, setContactSaved] = useState(false)
  const [src, setSrc] = useState('')

  // Client-only URL read avoids a Suspense boundary for useSearchParams.
  useEffect(() => {
    try {
      const s = new URLSearchParams(window.location.search).get('src') || ''
      setSrc(s)
      // Persist the QR source so it survives into the scan flow + final intake
      // for lead attribution (which physical card this came from).
      if (s) localStorage.setItem('techgap_src', s)
      setContactSaved(localStorage.getItem('techgap_contact_saved') === '1')
    } catch {}
  }, [])

  // Fire-and-forget tracking; never block the tap.
  const track = (event: string) => {
    try {
      fetch('/api/events', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ event, src }),
        keepalive: true,
      }).catch(() => {})
    } catch {}
  }

  // The anchor's default navigation to /igor.vcf is what actually opens the
  // phone's "Add to Contacts" sheet, so we do NOT preventDefault here.
  const onSaveContact = () => {
    try {
      localStorage.setItem('techgap_contact_saved', '1')
    } catch {}
    setContactSaved(true)
    track('contact_saved')
  }

  const scanHref = `/techgap/scan${src ? `?src=${encodeURIComponent(src)}` : ''}`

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
          maxWidth: 420,
          margin: '0 auto',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          textAlign: 'center',
          padding: '2.5rem 1.25rem',
          gap: '1.4rem',
        }}
      >
        {/* Photo */}
        <div className="tg-card-photo tg-card-shine">
          <Image
            src="/techgap/igor.webp"
            alt="Igor Ulasenka, founder of Syntecho"
            width={168}
            height={168}
            priority
          />
        </div>

        {/* Name + brand + tagline */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
          <span
            style={{
              fontSize: '1.9rem',
              fontWeight: 800,
              letterSpacing: '-0.02em',
              color: 'var(--tg-text)',
              lineHeight: 1.1,
            }}
          >
            Igor Ulasenka
          </span>
          <span
            className="tg-mono"
            style={{
              fontSize: '0.82rem',
              letterSpacing: '0.28em',
              textTransform: 'uppercase',
              color: 'var(--tg-accent)',
            }}
          >
            Syntecho
          </span>
          <span
            style={{
              marginTop: '0.15rem',
              fontSize: '0.98rem',
              color: 'var(--tg-muted)',
            }}
          >
            We close the technology gap.
          </span>
        </div>

        {/* Save My Contact — anchor to the static vCard so it lands in the phone */}
        <div style={{ width: '100%', maxWidth: 320, display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          <a
            className="tg-btn"
            href="/igor.vcf"
            download="Igor-Ulasenka.vcf"
            onClick={onSaveContact}
            style={{ textDecoration: 'none', minHeight: 54 }}
            aria-label="Save Igor's contact to your phone"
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
          </a>
          <span style={{ fontSize: '0.8rem', color: 'var(--tg-faint)' }}>
            Goes straight to your contacts. No form, no signup.
          </span>
        </div>

        {/* Bridge — visually quieter than the card */}
        <div
          style={{
            width: '100%',
            maxWidth: 320,
            display: 'flex',
            flexDirection: 'column',
            gap: '0.7rem',
            marginTop: '0.75rem',
            paddingTop: '1.4rem',
            borderTop: '1px solid var(--tg-border)',
          }}
        >
          <p
            style={{
              margin: 0,
              fontSize: '1rem',
              lineHeight: 1.55,
              color: 'var(--tg-muted)',
              textWrap: 'pretty',
            }}
          >
            While you&apos;re here — see what your business is{' '}
            <span className="tg-em">still doing by hand.</span>
          </p>
          <a
            href={scanHref}
            className="tg-btn tg-btn--ghost"
            onClick={() => track('scan_click')}
            style={{ textDecoration: 'none', minHeight: 52 }}
          >
            Check My Business <ArrowRight size={18} />
          </a>
          <span
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.4rem',
              fontSize: '0.8rem',
              color: 'var(--tg-faint)',
            }}
          >
            <Clock size={13} /> Takes about 90 seconds · Free report within one business day
          </span>
        </div>

        {/* Footer */}
        <div
          className="tg-mono"
          style={{
            marginTop: '1.5rem',
            fontSize: '0.68rem',
            letterSpacing: '0.24em',
            textTransform: 'uppercase',
            color: 'var(--tg-faint)',
          }}
        >
          Syntecho
        </div>
      </div>
    </main>
  )
}
