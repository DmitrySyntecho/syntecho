'use client'

import { useState } from 'react'
import { ArrowRight } from 'lucide-react'
import { QuoteFormModal } from '@/components/quote-form-modal'
import { CtaBand } from '@/components/redesign/kit/blocks'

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
      <CtaBand
        title={title}
        text={microcopy ? `${description} ${microcopy}` : description}
        action={
          <button type="button" onClick={() => setModalOpen(true)} className="rd-btn rd-btn-primary">
            {ctaLabel}
            <ArrowRight className="h-4 w-4" />
          </button>
        }
        secondary={{ label: 'View Case Studies', href: '/work' }}
      />
      <QuoteFormModal isOpen={modalOpen} onClose={() => setModalOpen(false)} />
    </>
  )
}
