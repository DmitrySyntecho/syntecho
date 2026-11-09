'use client'

import { useState } from 'react'
import { ArrowRight, Building2, CheckCircle2 } from 'lucide-react'
import { FadeIn } from '@/components/fade-in'
import { QuoteFormModal } from '@/components/quote-form-modal'
import { Breadcrumbs } from '@/components/breadcrumbs'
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
      <section className="relative overflow-hidden pt-28 pb-20 lg:pt-36 lg:pb-28">
        <div className="pointer-events-none absolute inset-0">
          <div className="grid-pattern absolute inset-0" />
          <div
            className="absolute inset-0"
            style={{
              background:
                'radial-gradient(ellipse 70% 50% at 50% 40%, oklch(0.58 0.23 290 / 0.15) 0%, transparent 70%)',
            }}
          />
        </div>

        <div className="relative mx-auto max-w-7xl px-6">
          <FadeIn>
            <Breadcrumbs items={[{ label: 'Syntecho', href: '/' }, { label: breadcrumbLabel }]} />
          </FadeIn>

          <div className="grid items-center gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16">
            <div className="flex flex-col gap-5">
              <FadeIn>
                <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3 py-1">
                  <Building2 className="h-3.5 w-3.5 text-primary" />
                  <span className="text-xs font-medium uppercase tracking-wider text-primary">{badge}</span>
                </div>
              </FadeIn>

              <FadeIn delay={100}>
                <h1 className="text-4xl font-bold leading-[1.05] tracking-tight text-foreground text-balance md:text-5xl lg:text-[3.35rem]">
                  {heading}
                </h1>
              </FadeIn>

              <FadeIn delay={180}>
                <p className="max-w-2xl text-lg leading-relaxed text-muted-foreground">{description}</p>
              </FadeIn>

              <FadeIn delay={250}>
                <ul className="space-y-2.5">
                  {bullets.map((item) => (
                    <li key={item} className="flex items-center gap-2.5 text-sm text-foreground/70">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-primary" />
                      {item}
                    </li>
                  ))}
                </ul>
              </FadeIn>

              <FadeIn delay={320}>
                <div className="pt-2">
                  <button onClick={() => setModalOpen(true)} className="btn-primary gap-2">
                    {ctaLabel}
                    <ArrowRight className="h-5 w-5" />
                  </button>
                  <p className="microcopy">{ctaMicrocopy}</p>
                </div>
              </FadeIn>
            </div>

            <div className="space-y-4">
              <CityHubTrustStats stats={trustStats} />
              {trustSummary ? (
                <FadeIn delay={260} className="rounded-xl border border-border/50 bg-card/50 p-5 text-sm leading-relaxed text-muted-foreground backdrop-blur-sm">
                  {trustSummary}
                </FadeIn>
              ) : null}
            </div>
          </div>
        </div>
      </section>

      <QuoteFormModal isOpen={modalOpen} onClose={() => setModalOpen(false)} />
    </>
  )
}
