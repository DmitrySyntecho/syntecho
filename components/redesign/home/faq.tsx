'use client'

import { useState } from 'react'
import { Plus } from 'lucide-react'
import { Reveal } from '@/components/redesign/motion'

const faqs = [
  {
    q: 'What does Syntecho do?',
    a: 'Syntecho helps growing businesses design, build, and improve custom software systems. We specialize in custom software development, internal business systems, client and vendor portals, workflow automation, CRM and ERP integrations, dashboards and reporting, and AI automation. We focus on systems that solve real operational problems, not generic software.',
  },
  {
    q: 'What types of businesses does Syntecho work with?',
    a: 'We work with growing companies ($5M-$50M+), professional services firms (law, consulting, accounting), and organizations in digital transition. Our clients typically have outgrown off-the-shelf platforms, need tight integrations across multiple systems, or require software specifically designed around their unique workflows.',
  },
  {
    q: 'Can Syntecho integrate with our current systems?',
    a: 'Yes. Integration is a core part of our approach. We build systems that connect seamlessly with your CRM, ERP, accounting software, payment processing, and custom systems. Data flows cleanly across your entire tech stack without manual entry.',
  },
  {
    q: 'How long does a typical project take?',
    a: 'Discovery and planning typically takes 2-4 weeks. Development timelines vary based on scope: small integrations or automations can be delivered in 4-6 weeks, while full custom platforms typically take 3-6 months. We provide detailed timelines after discovery.',
  },
]

export function RdFaq() {
  const [open, setOpen] = useState<number | null>(0)

  return (
    <section className="rd-white py-24 md:py-32">
      <div className="rd-container grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <Reveal from="left" className="flex flex-col gap-5 lg:sticky lg:top-32 lg:self-start">
          <span className="rd-kicker">
            <span className="rd-shard" aria-hidden="true" />
            FAQ
          </span>
          <h2 className="rd-h2">Frequently Asked Questions</h2>
          <p className="rd-lead" style={{ color: 'var(--rd-text-2)' }}>
            Everything you need to know about working with Syntecho
          </p>
        </Reveal>

        <Reveal from="right" stagger={0.08} as="ul" className="flex flex-col border-t border-[color:var(--rd-line)]">
          {faqs.map((f, i) => {
            const isOpen = open === i
            return (
              <li key={f.q} data-reveal-item className="border-b" style={{ borderColor: 'var(--rd-line)' }}>
                <h3>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`faq-${i}`}
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="group flex w-full items-center justify-between gap-4 py-5 text-left md:gap-6 md:py-6"
                  >
                    <span className="text-[17px] font-medium leading-snug md:text-[18px] tracking-[-0.01em] transition-colors duration-500 group-hover:text-[color:var(--rd-accent)] lg:text-[20px]">
                      {f.q}
                    </span>
                    <span
                      className="grid h-9 w-9 flex-none md:h-10 md:w-10 place-items-center rounded-full transition-all duration-500 [transition-timing-function:var(--rd-ease)]"
                      style={{
                        background: isOpen ? 'var(--rd-accent)' : 'var(--rd-paper)',
                        color: isOpen ? '#fff' : 'var(--rd-text)',
                        transform: isOpen ? 'rotate(45deg)' : 'none',
                      }}
                    >
                      <Plus className="h-4 w-4" />
                    </span>
                  </button>
                </h3>
                <div
                  id={`faq-${i}`}
                  className="grid transition-[grid-template-rows] duration-500 [transition-timing-function:var(--rd-ease)]"
                  style={{ gridTemplateRows: isOpen ? '1fr' : '0fr' }}
                >
                  <div className="overflow-hidden">
                    <p className="rd-body max-w-[640px] pb-6 text-[16px]" style={{ color: 'var(--rd-text-2)' }}>
                      {f.a}
                    </p>
                  </div>
                </div>
              </li>
            )
          })}
        </Reveal>
      </div>
    </section>
  )
}
