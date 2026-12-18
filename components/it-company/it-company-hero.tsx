'use client'

import { useState } from 'react'
import { QuoteFormModal } from '@/components/quote-form-modal'
import { PageHero } from '@/components/redesign/kit/page-hero'
import { CityHubTrustStats, type CityHubTrustStat } from '@/components/city/city-hub-trust-stats'

export interface ITCompanyHeroProps {
  breadcrumbLabel: string
  badge: string
  heading: string
  description: string
  bullets: string[]
  ctaLabel: string
  ctaMicrocopy: string
  trustStats: CityHubTrustStat[]
  trustSummary?: string
}

export function ITCompanyHero({
  breadcrumbLabel,
  badge,
  heading,
  description,
  bullets,
  ctaLabel,
  ctaMicrocopy,
  trustStats,
  trustSummary,
}: ITCompanyHeroProps) {
  const [modalOpen, setModalOpen] = useState(false)

  return (
    <>
      <PageHero
        crumbs={[{ label: 'Syntecho', href: '/' }, { label: breadcrumbLabel }]}
        kicker={badge}
        title={heading}
        description={description}
        bullets={bullets}
        cta={{ label: ctaLabel, onClick: () => setModalOpen(true) }}
        microcopy={ctaMicrocopy}
        asideBelow={
          trustStats.length > 0 || trustSummary ? (
            <div className="flex flex-col gap-3">
              {trustStats.length > 0 && <CityHubTrustStats stats={trustStats} />}
              {trustSummary ? (
                <p className="text-[14px] leading-relaxed" style={{ color: 'var(--rd-on-dark-3)' }}>
                  {trustSummary}
                </p>
              ) : null}
            </div>
          ) : undefined
        }
      />
      <QuoteFormModal isOpen={modalOpen} onClose={() => setModalOpen(false)} />
    </>
  )
}
