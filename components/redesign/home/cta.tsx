'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { QuoteFormModal } from '@/components/quote-form-modal'
import { Reveal } from '@/components/redesign/motion'

const outcomes = [
  { n: '01', t: "What's broken", d: 'Where data, workflows and tools break down today.' },
  { n: '02', t: "What it's costing you", d: 'Hours, errors and missed revenue, in plain numbers.' },
  { n: '03', t: 'What to fix first', d: 'A short, ordered roadmap you can act on.' },
]

export function RdCta() {
  const [open, setOpen] = useState(false)

  return (
    <section id="qualify" className="rd-dark relative overflow-hidden">
      <div className="absolute inset-0" aria-hidden="true">
        <Image src="/images/home-redesign/cta.webp" alt="" fill sizes="100vw" className="object-cover object-[70%_center]" />
        <div
          className="absolute inset-0"
          style={{ background: 'linear-gradient(90deg, #0d0b1a 0%, rgba(13,11,26,0.92) 40%, rgba(13,11,26,0.55) 75%, rgba(13,11,26,0.35) 100%)' }}
        />
      </div>

      <div className="rd-container relative flex flex-col gap-14 py-24 md:py-32">
        <Reveal from="left" className="flex max-w-[640px] flex-col gap-6">
          <span className="rd-kicker">
            <span className="rd-shard" aria-hidden="true" />
            Free assessment
          </span>
          <h2 className="rd-h2 text-white">Get a free systems assessment</h2>
          <p className="rd-lead" style={{ color: 'var(--rd-on-dark-2)' }}>
            Tell us about your current setup and we&apos;ll identify what&apos;s broken, what&apos;s costing you
            and what to fix first.
          </p>
          <div className="flex flex-col gap-3 pt-2 sm:flex-row">
            <button type="button" onClick={() => setOpen(true)} className="rd-btn rd-btn-primary">
              Start my assessment
              <ArrowRight className="h-4 w-4" />
            </button>
            <Link href="/contact" className="rd-btn rd-btn-ghost">
              Talk to our team
            </Link>
          </div>
        </Reveal>

        <Reveal from="right" stagger={0.12} as="ol" className="grid gap-3 md:grid-cols-3">
          {outcomes.map((o) => (
            <li
              key={o.n}
              data-reveal-item
              className="flex flex-col gap-3 rounded-[16px] p-6 backdrop-blur-xl"
              style={{ background: 'rgba(20, 17, 42, 0.66)', boxShadow: '0 0 0 1px var(--rd-line-dark) inset' }}
            >
              <span className="font-mono text-[13px]" style={{ color: 'var(--rd-accent-soft)' }}>
                {o.n}
              </span>
              <span className="rd-h3 text-white">{o.t}</span>
              <span className="rd-body" style={{ color: 'var(--rd-on-dark-2)' }}>
                {o.d}
              </span>
            </li>
          ))}
        </Reveal>
      </div>

      <QuoteFormModal isOpen={open} onClose={() => setOpen(false)} />
    </section>
  )
}
