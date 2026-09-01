'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Check, UserPlus, ArrowRight } from 'lucide-react'
import type { Person } from './people'

// Relative so it resolves on any deployment (preview + prod), never a dead
// absolute link to a page that isn't live yet. Same pulse flow for everyone.
const SCAN = '/pulse'

export function ConferenceCard({ person }: { person: Person }) {
  const router = useRouter()
  // Transient "Saved ✓" confirmation only — the button always stays a working
  // download link so the contact can be saved again on every visit/tap.
  const [justSaved, setJustSaved] = useState(false)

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
    // Let the vCard download / contact sheet fire first, flash "Saved ✓", then
    // send them straight to the Pulse Check so they can't miss it (the CTA can
    // sit below the fold). Returning to the card resets the button, so saving
    // again always works.
    setJustSaved(true)
    track('contact_saved')
    window.setTimeout(() => {
      router.push(SCAN)
    }, 900)
  }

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
          <a
            className="confcard__btn confcard__btn--primary"
            href={person.vcf}
            download={person.vcfDownloadName}
            onClick={onSave}
            aria-live="polite"
          >
            {justSaved ? (
              <>
                <Check size={20} strokeWidth={2.5} /> Saved
              </>
            ) : (
              <>
                <UserPlus size={20} strokeWidth={2.2} /> Save My Contact
              </>
            )}
          </a>
        </div>

        <section className="confcard__bridge">
          <p className="confcard__bridge-line">How ready is your business for AI?</p>
          <p className="confcard__bridge-sub">
            Most aren&apos;t — their data lives in inboxes, spreadsheets, and someone&apos;s head.
            Find out where you stand.
          </p>
          <a
            className="confcard__btn confcard__btn--pulse"
            href={SCAN}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => track('pulse_check')}
          >
            Get My AI Readiness Score <ArrowRight size={20} strokeWidth={2.2} />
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
