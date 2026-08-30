'use client'

import { useEffect, useState } from 'react'
import {
  Check,
  UserPlus,
  MessageSquare,
  Phone,
  Mail,
  Globe,
  Instagram,
  Linkedin,
  ArrowRight,
  type LucideIcon,
} from 'lucide-react'

/* ── Live conference contact data — used everywhere on this card.
   PHONE must be E.164 and match TEL in /public/igor.vcf. ── */
const PHONE = '+18182993960'
const EMAIL = 'igor@syntecho.com'
const WEBSITE = 'https://syntecho.com'
const INSTAGRAM = 'https://instagram.com/igorvlas.life'
const LINKEDIN = 'https://linkedin.com/in/igor-ulasenka-221a5393'
// Relative so it resolves on any deployment (preview + prod), never a dead
// absolute link to a page that isn't live yet.
const SCAN = '/pulse'

/* Ends mid-sentence so they type their name and hit send — capturing THEIR
   number. ?&body= works on both iOS and Android. */
const SMS_HREF = `sms:${PHONE}?&body=${encodeURIComponent('Hi Igor — great meeting you! This is ')}`

type Row = { icon: LucideIcon; label: string; href: string; event: string; external?: boolean }

const ROWS: Row[] = [
  { icon: Phone, label: 'Call', href: `tel:${PHONE}`, event: 'call' },
  { icon: Mail, label: 'Email', href: `mailto:${EMAIL}`, event: 'email' },
  { icon: Globe, label: 'syntecho.com', href: WEBSITE, event: 'website', external: true },
  { icon: Instagram, label: 'Instagram', href: INSTAGRAM, event: 'instagram', external: true },
  { icon: Linkedin, label: 'LinkedIn', href: LINKEDIN, event: 'linkedin', external: true },
]

function track(event: string) {
  try {
    fetch('/api/events', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ event, page: '/card', ts: Date.now() }),
      keepalive: true,
    }).catch(() => {})
  } catch {}
}

export function ConferenceCard() {
  const [saved, setSaved] = useState(false)

  useEffect(() => {
    try {
      setSaved(localStorage.getItem('card_contact_saved') === '1')
    } catch {}
  }, [])

  function onSave() {
    try {
      localStorage.setItem('card_contact_saved', '1')
    } catch {}
    setSaved(true)
    track('contact_saved')
  }

  return (
    <main className="confcard">
      <div className="confcard__inner">
        <div className="confcard__photo">
          <img
            src="/techgap/igor.webp"
            alt="Igor Ulasenka, Founder of Syntecho"
            width={148}
            height={148}
            loading="eager"
            decoding="async"
          />
        </div>

        <div>
          <h1 className="confcard__name">Igor Ulasenka</h1>
          <p className="confcard__org">SYNTECHO</p>
          <p className="confcard__descriptor">Custom Software · Automation · AI Agents</p>
          <p className="confcard__tag">Close the gaps. Control the pulse. Own your freedom.</p>
        </div>

        <div className="confcard__actions">
          {saved ? (
            <span className="confcard__btn confcard__btn--saved" aria-live="polite">
              <Check size={20} strokeWidth={2.5} /> Saved
            </span>
          ) : (
            <a
              className="confcard__btn confcard__btn--primary"
              href="/igor.vcf"
              download="Igor-Ulasenka.vcf"
              onClick={onSave}
            >
              <UserPlus size={20} strokeWidth={2.2} /> Save My Contact
            </a>
          )}
          <a
            className="confcard__btn confcard__btn--outline"
            href={SMS_HREF}
            onClick={() => track('text_me')}
          >
            <MessageSquare size={20} strokeWidth={2.2} /> Text Me — So I Have Your Number
          </a>
        </div>

        <ul className="confcard__list">
          {ROWS.map((r) => {
            const Icon = r.icon
            return (
              <li key={r.event}>
                <a
                  className="confcard__row"
                  href={r.href}
                  onClick={() => track(r.event)}
                  {...(r.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                >
                  <span className="confcard__row-icon" aria-hidden>
                    <Icon size={20} strokeWidth={2} />
                  </span>
                  <span className="confcard__row-label">{r.label}</span>
                </a>
              </li>
            )
          })}
        </ul>

        <section className="confcard__bridge">
          <p className="confcard__bridge-line">How ready is your business for AI?</p>
          <a
            className="confcard__btn confcard__btn--primary"
            href={SCAN}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => track('pulse_check')}
          >
            Get My Free Pulse Check <ArrowRight size={20} strokeWidth={2.2} />
          </a>
          <p className="confcard__bridge-micro">
            Takes about 90 seconds · Report in your inbox within the hour
          </p>
        </section>

        <p className="confcard__footer">SINTECRA · SYNTECHO</p>
      </div>
    </main>
  )
}
