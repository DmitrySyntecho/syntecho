'use client'

import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { cn } from '@/lib/utils'
import { FadeIn } from '@/components/fade-in'

const homepageFaqs = [
  {
    question: 'What does Syntecho do?',
    answer: 'Syntecho helps growing businesses design, build, and improve custom software systems. We specialize in custom software development, internal business systems, client and vendor portals, workflow automation, CRM and ERP integrations, dashboards and reporting, and AI automation. We focus on systems that solve real operational problems, not generic software.'
  },
  {
    question: 'What types of businesses does Syntecho work with?',
    answer: 'We work with growing companies ($5M-$50M+), professional services firms (law, consulting, accounting), and organizations in digital transition. Our clients typically have outgrown off-the-shelf platforms, need tight integrations across multiple systems, or require software specifically designed around their unique workflows.'
  },
  {
    question: 'Does Syntecho only build custom software?',
    answer: 'No. We build custom software, but we also specialize in integrations and optimization of existing platforms like Odoo, Salesforce, and NetSuite. Many of our projects involve combinations of custom development, platform implementations, and integration work.'
  },
  {
    question: 'Can Syntecho integrate with our current systems?',
    answer: 'Yes. Integration is a core part of our approach. We build systems that connect seamlessly with your CRM, ERP, accounting software, payment processing, and custom systems. Data flows cleanly across your entire tech stack without manual entry.'
  },
  {
    question: 'How do I know if we need custom software or better integrations?',
    answer: 'If your competitive advantage depends on unique workflows, you likely need custom software. If your problem is disconnected tools and data silos, integrations might solve it. If you\'re experiencing both—unique workflows AND disconnected systems—you probably need both. We help diagnose this during discovery conversations.'
  },
]

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  return (
    <section className="relative py-20 lg:py-28">
      <div className="relative mx-auto max-w-4xl px-6">
        <FadeIn className="mb-12 text-center">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Frequently Asked Questions
          </h2>
          <p className="mt-4 text-base text-foreground/60">
            Everything you need to know about working with Syntecho
          </p>
        </FadeIn>

        <FadeIn delay={200}>
          <div className="space-y-3">
            {homepageFaqs.map((faq, index) => (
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
                    openIndex === index ? 'max-h-60 pb-4' : 'max-h-0'
                  )}
                >
                  <p className="px-6 text-sm leading-relaxed text-muted-foreground">{faq.answer}</p>
                </div>
              </div>
            ))}
          </div>
        </FadeIn>
      </div>
    </section>
  )
}
