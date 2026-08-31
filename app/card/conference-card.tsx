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
import type { Person } from './people'

// Relative so it resolves on any deployment (preview + prod), never a dead
// absolute link to a page that isn't live yet. Same pulse flow for everyone.
const SCAN = '/pulse'

type Row = { icon: LucideIcon; label: string; href: string; event: string; external?: boolean }

function buildRows(person: Person): Row[] {
  const rows: Row[] = []
  if (person.phone) {
    rows.push({ icon: Phone, label: 'Call', href: `tel:${person.phone}`, event: 'call' })
  }
  rows.push({ icon: Mail, label: 'Email', href: `mailto:${person.email}`, event: 'email' })
  rows.push({
    icon: Globe,
    label: person.website.replace(/^https?:\/\//, ''),
    href: person.website,
    event: 'website',
    external: true,
  })
  if (person.instagram) {
    rows.push({
      icon: Instagram,
      label: 'Instagram',
      href: person.instagram,
      event: 'instagram',
      external: true,
    })
  }
  if (person.linkedin) {
    rows.push({
      icon: Linkedin,
      label: 'LinkedIn',
      href: person.linkedin,
      event: 'linkedin',
      external: true,
    })
  }
  return rows
}

export function ConferenceCard({ person }: { person: Person }) {
  const [saved, setSaved] = useState(false)

  // Per-person save flag so saving one card doesn't mark another as saved.
  const savedKey = `card_contact_saved_${person.slug}`

  useEffect(() => {
    try {
      setSaved(localStorage.getItem(savedKey) === '1')
    } catch {}
  }, [savedKey])

  function track(event: string) {
    try {
      fetch('/api/events', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ event, page: person.cardPath, person: person.slug, ts: Date.now() }),
        keepalive: true,
      }).catch(() => {})
    } catch {}
  }

  function onSave() {
    try {
      localStorage.setItem(savedKey, '1')
    } catch {}
    setSaved(true)
    track('contact_saved')
  }

  // Ends mid-sentence so they type their name and hit send — capturing THEIR
  // number. ?&body= works on both iOS and Android.
  const smsHref = person.phone
    ? `sms:${person.phone}?&body=${encodeURIComponent(
        `Hi ${person.firstName} — great meeting you! This is `,
      )}`
    : undefined

  const rows = buildRows(person)

  return (
    <main className="confcard">
      <div className="confcard__inner">
        <div className="confcard__photo">
          {person.photo ? (
            <img
              src={person.photo || '/placeholder.svg'}
              alt={`${person.name}, Syntecho`}
              width={148}
              height={148}
              loading="eager"
              decoding="async"
            />
          ) : (
            <span className="confcard__initials" aria-label={person.name}>
              {person.initials}
            </span>
          )}
        </div>

        <div>
          <h1 className="confcard__name">{person.name}</h1>
          <p className="confcard__org">SYNTECHO</p>
          <p className="confcard__descriptor">{person.descriptor}</p>
          <p className="confcard__tag">{person.tagline}</p>
        </div>

        <div className="confcard__actions">
          {saved ? (
            <span className="confcard__btn confcard__btn--saved" aria-live="polite">
              <Check size={20} strokeWidth={2.5} /> Saved
            </span>
          ) : (
            <a
              className="confcard__btn confcard__btn--primary"
              href={person.vcf}
              download={person.vcfDownloadName}
              onClick={onSave}
            >
              <UserPlus size={20} strokeWidth={2.2} /> Save My Contact
            </a>
          )}
          {smsHref && (
            <a
              className="confcard__btn confcard__btn--outline"
              href={smsHref}
              onClick={() => track('text_me')}
            >
              <MessageSquare size={20} strokeWidth={2.2} /> Text Me — So I Have Your Number
            </a>
          )}
        </div>

        <ul className="confcard__list">
          {rows.map((r) => {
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
            Takes about 90 seconds · Report in your inbox within one business day
          </p>
        </section>

        <p className="confcard__footer">SYNTECHO</p>
      </div>
    </main>
  )
}
