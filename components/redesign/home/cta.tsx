'use client'

import { useState } from 'react'
import Image from 'next/image'
import { ArrowRight } from 'lucide-react'
import { QuoteFormModal } from '@/components/quote-form-modal'
import { Reveal } from '@/components/redesign/motion'

// Copy is verbatim from the original homepage assessment (SEO: do not reword).
const step1Options = [
  'CRM setup or integration (HubSpot, Salesforce, Odoo)',
  'Website or web application development',
  'Payments, subscriptions, or Stripe setup',
  'Accounting or QuickBooks integration',
  'Automation or API integrations',
  'Performance, security, or scaling issues',
  'Not sure — need help figuring it out',
]

const TOTAL = 6

export function RdCta() {
  const [open, setOpen] = useState(false)
  const [intent, setIntent] = useState('')

  const pick = (option: string) => {
    setIntent(option)
    setOpen(true)
  }

  return (
    <section id="qualify" className="rd-dark relative overflow-hidden">
      <div className="absolute inset-0" aria-hidden="true">
        <Image src="/images/home-redesign/cta.webp" alt="" fill sizes="100vw" className="object-cover object-[70%_center]" />
        <div
          className="absolute inset-0"
          style={{ background: 'linear-gradient(90deg, #0d0b1a 0%, rgba(13,11,26,0.92) 40%, rgba(13,11,26,0.7) 75%, rgba(13,11,26,0.55) 100%)' }}
        />
      </div>

      <div className="rd-container relative grid items-center gap-12 py-24 md:py-32 lg:grid-cols-[minmax(0,1fr)_minmax(0,560px)] lg:gap-16">
        <Reveal from="left" className="flex max-w-[600px] flex-col gap-6">
          <span className="rd-kicker">
            <span className="rd-shard" aria-hidden="true" />
            Free Assessment
          </span>
          <h2 className="rd-h2 text-white">Get a Free Systems Assessment</h2>
          <p className="rd-lead" style={{ color: 'var(--rd-on-dark-2)' }}>
            Tell us about your current setup and we&apos;ll identify what&apos;s broken, what&apos;s costing you, and
            what to fix first.
          </p>
        </Reveal>

        <Reveal from="right">
          <div className="rd flex flex-col gap-6 rounded-[24px] bg-white p-6 md:p-8" style={{ boxShadow: '0 30px 80px -30px rgba(0,0,0,0.6)' }}>
            <div className="flex flex-col gap-2">
              <div className="flex items-center justify-between text-[13px]" style={{ color: 'var(--rd-text-3)' }}>
                <span>
                  Step 1 of {TOTAL}
                </span>
                <span>{Math.round((1 / TOTAL) * 100)}%</span>
              </div>
              <div className="h-1 w-full rounded-full" style={{ background: 'var(--rd-line)' }}>
                <div className="h-1 rounded-full" style={{ width: `${(1 / TOTAL) * 100}%`, background: 'var(--rd-accent)' }} />
              </div>
            </div>

            <h3 className="text-[20px] font-medium leading-tight tracking-[-0.01em]" style={{ color: 'var(--rd-text)' }}>
              What do you need help with right now?
            </h3>

            <div className="flex flex-col gap-2.5">
              {step1Options.map((option) => (
                <button
                  key={option}
                  type="button"
                  onClick={() => pick(option)}
                  data-selected={intent === option ? '' : undefined}
                  className="rd-option w-full justify-between"
                  style={{ minHeight: 52 }}
                >
                  <span>{option}</span>
                  <ArrowRight className="h-4 w-4 flex-none" style={{ color: 'var(--rd-accent)' }} aria-hidden="true" />
                </button>
              ))}
            </div>
          </div>
        </Reveal>
      </div>

      <QuoteFormModal isOpen={open} onClose={() => setOpen(false)} />
    </section>
  )
}
