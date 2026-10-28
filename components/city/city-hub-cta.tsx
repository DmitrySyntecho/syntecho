'use client'

import { useState } from 'react'
import { ArrowRight } from 'lucide-react'
import { FadeIn } from '@/components/fade-in'
import { QuoteFormModal } from '@/components/quote-form-modal'

export interface CityHubCtaProps {
  title: string
  description: string
  ctaLabel: string
  microcopy?: string
}

export function CityHubCta({ title, description, ctaLabel, microcopy }: CityHubCtaProps) {
  const [modalOpen, setModalOpen] = useState(false)

  return (
    <>
      <section className="relative border-t border-border/30 py-24">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent" />
        </div>
        <div className="relative mx-auto max-w-3xl px-6 text-center">
          <FadeIn>
            <h2 className="text-3xl font-bold text-foreground text-balance md:text-4xl">
              {title}
            </h2>
            <p className="mx-auto mt-4 max-w-2xl leading-relaxed text-muted-foreground">
              {description}
            </p>
            <div className="mt-8">
              <button onClick={() => setModalOpen(true)} className="btn-primary gap-2">
                {ctaLabel}
                <ArrowRight className="h-4 w-4" />
              </button>
              {microcopy ? <p className="microcopy">{microcopy}</p> : null}
            </div>
          </FadeIn>
        </div>
      </section>

      <QuoteFormModal isOpen={modalOpen} onClose={() => setModalOpen(false)} />
    </>
  )
}
