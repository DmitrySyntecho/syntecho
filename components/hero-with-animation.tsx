'use client'

import type { ReactNode } from 'react'
import { useState } from 'react'
import { usePathname } from 'next/navigation'
import { QuoteFormModal } from '@/components/quote-form-modal'
import { PageHero, type HeroCrumb } from '@/components/redesign/kit/page-hero'
import { slugToLabel } from '@/lib/locations'

// Kept for the callers; the hero now shows the page's Higgsfield scene instead.
type AnimationType = string

interface HeroWithAnimationProps {
  title: string
  description: string
  badge?: string
  bullets?: string[]
  microcopy?: string
  primaryCTA?: {
    text: string
    href?: string
  }
  // secondaryCTA kept in interface for backward compat but no longer rendered
  secondaryCTA?: {
    text: string
    href: string
  }
  animationType: AnimationType
  sideContent?: ReactNode
}

export function HeroWithAnimation({
  title,
  description,
  badge,
  bullets,
  microcopy = 'No credit card required. Free consultation.',
  primaryCTA = { text: 'Get a Free Consultation' },
  sideContent,
}: HeroWithAnimationProps) {
  const [modalOpen, setModalOpen] = useState(false)
  const pathname = usePathname() || '/'

  // Breadcrumb: Syntecho > [path segments]. Last segment is the current page.
  const segments = pathname.split('/').filter(Boolean)
  const crumbs: HeroCrumb[] = [
    { label: 'Syntecho', href: '/' },
    ...segments.map((seg, i) => ({
      label: slugToLabel(seg),
      href: i < segments.length - 1 ? `/${segments.slice(0, i + 1).join('/')}` : undefined,
    })),
  ]

  return (
    <>
      <PageHero
        crumbs={crumbs}
        kicker={badge}
        title={title}
        description={description}
        bullets={bullets}
        cta={
          primaryCTA.href
            ? { label: primaryCTA.text, href: primaryCTA.href }
            : { label: primaryCTA.text, onClick: () => setModalOpen(true) }
        }
        microcopy={microcopy}
        asideBelow={sideContent}
      />
      <QuoteFormModal isOpen={modalOpen} onClose={() => setModalOpen(false)} />
    </>
  )
}
