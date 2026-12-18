'use client'

import { useState, type ReactNode } from 'react'
import { Plus } from 'lucide-react'
import { Reveal } from '@/components/redesign/motion'

export type QA = { q: string; a: ReactNode }

/** Accordion list; emits FAQPage JSON-LD when answers are plain strings. */
export function FaqList({ items, schema = true }: { items: QA[]; schema?: boolean }) {
  const [open, setOpen] = useState<number | null>(0)
  const ld = schema && items.every((i) => typeof i.a === 'string')
  return (
    <>
      {ld && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'FAQPage',
              mainEntity: items.map((i) => ({ '@type': 'Question', name: i.q, acceptedAnswer: { '@type': 'Answer', text: i.a } })),
            }),
          }}
        />
      )}
      <Reveal from="right" stagger={0.06} as="ul" className="flex flex-col border-t border-[color:var(--rd-line)]">
        {items.map((f, i) => {
          const isOpen = open === i
          return (
            <li key={f.q} data-reveal-item className="border-b" style={{ borderColor: 'var(--rd-line)' }}>
              <h3>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="group flex w-full items-center justify-between gap-4 py-5 text-left md:gap-6 md:py-6"
                >
                  <span className="text-[17px] font-medium leading-snug tracking-[-0.01em] transition-colors duration-500 group-hover:text-[color:var(--rd-accent)] md:text-[19px]">
                    {f.q}
                  </span>
                  <span
                    className="grid h-9 w-9 flex-none place-items-center rounded-full transition-all duration-500 md:h-10 md:w-10"
                    style={{ background: isOpen ? 'var(--rd-accent)' : 'var(--rd-paper)', color: isOpen ? '#fff' : 'var(--rd-text)', transform: isOpen ? 'rotate(45deg)' : 'none' }}
                  >
                    <Plus className="h-4 w-4" />
                  </span>
                </button>
              </h3>
              <div className="grid transition-[grid-template-rows] duration-500" style={{ gridTemplateRows: isOpen ? '1fr' : '0fr' }}>
                <div className="overflow-hidden">
                  <div className="rd-body max-w-[680px] pb-6 text-[16px]" style={{ color: 'var(--rd-text-2)' }}>
                    {f.a}
                  </div>
                </div>
              </div>
            </li>
          )
        })}
      </Reveal>
    </>
  )
}
