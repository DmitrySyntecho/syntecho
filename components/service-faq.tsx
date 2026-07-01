'use client'

import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { cn } from '@/lib/utils'

export function ServiceFAQ({ faqs }: { faqs: { question: string; answer: string }[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  return (
    <div className="mt-10 space-y-3">
      {faqs.map((faq, index) => (
        <div
          key={index}
          className="card-glow rounded-xl border border-border/50 bg-card"
        >
          <button
            onClick={() => setOpenIndex(openIndex === index ? null : index)}
            className="flex w-full items-center justify-between px-6 py-4 text-left"
          >
            <span className="text-sm font-semibold text-foreground">{faq.question}</span>
            <ChevronDown
              className={cn(
                'h-4 w-4 shrink-0 text-muted-foreground transition-transform',
                openIndex === index && 'rotate-180'
              )}
            />
          </button>
          <div
            className={cn(
              'overflow-hidden transition-all duration-300',
              openIndex === index ? 'max-h-[32rem] pb-4' : 'max-h-0'
            )}
          >
            <p className="px-6 text-sm leading-relaxed text-muted-foreground">{faq.answer}</p>
          </div>
        </div>
      ))}
    </div>
  )
}
