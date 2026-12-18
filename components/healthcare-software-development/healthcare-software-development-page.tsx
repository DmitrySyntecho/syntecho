'use client'

import { CityFinalCta } from '@/components/city/city-final-cta'
import {
  ArrowRight,
  BarChart3,
  Bot,
  Cloud,
  Shield,
  Smartphone,
  Video,
} from 'lucide-react'
import { ITCompanyHero } from '@/components/it-company/it-company-hero'
import { CityHubCaseStudies, type CityHubCaseStudiesProps } from '@/components/city/city-hub-case-studies'
import { CityHubDifferentiators, type CityHubDifferentiator } from '@/components/city/city-hub-differentiators'
import { CityHubFaqSection, type CityHubFaq } from '@/components/city/city-hub-faq'
import { CityHubPainPoints, type CityHubPainPoint } from '@/components/city/city-hub-pain-points'
import { CityHubProcess, type CityHubProcessStep } from '@/components/city/city-hub-process'
import { CityHubServices, type CityHubServiceCard } from '@/components/city/city-hub-services'
import { CityHubTechStack, type CityHubTechTab } from '@/components/city/city-hub-tech-stack'
import { CityHubTrustLine } from '@/components/city/city-hub-trust-line'
import type { CityHubTrustStat } from '@/components/city/city-hub-trust-stats'

export type HealthcareServiceIconKey =
  | 'video'
  | 'smartphone'
  | 'bot'
  | 'bar-chart-3'
  | 'shield'
  | 'cloud'

interface HealthcareServiceCard extends Omit<CityHubServiceCard, 'icon'> {
  icon: HealthcareServiceIconKey | CityHubServiceCard['icon']
}

const healthcareServiceIcons = {
  video: Video,
  smartphone: Smartphone,
  bot: Bot,
  'bar-chart-3': BarChart3,
  shield: Shield,
  cloud: Cloud,
} satisfies Record<HealthcareServiceIconKey, CityHubServiceCard['icon']>

export interface HealthcareSoftwareDevelopmentPageConfig {
  hero: {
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
  trustLine: string
  painPoints: {
    title: string
    description: string
    items: CityHubPainPoint[]
    footer: string
  }
  services: {
    title: string
    description: string
    items: HealthcareServiceCard[]
  }
  differentiators: {
    title: string
    items: CityHubDifferentiator[]
  }
  process: {
    title: string
    steps: CityHubProcessStep[]
  }
  techStack: {
    title: string
    tabs: CityHubTechTab[]
  }
  caseStudy?: CityHubCaseStudiesProps
  faq: {
    title: string
    items: CityHubFaq[]
  }
  finalCta?: {
    title: string
    description: string
    ctaLabel?: string
  }
}

export function HealthcareSoftwareDevelopmentPage({
  config,
}: {
  config: HealthcareSoftwareDevelopmentPageConfig
}) {
  const services = config.services.items.map((service) => ({
    ...service,
    icon: typeof service.icon === 'string' ? healthcareServiceIcons[service.icon] : service.icon,
  }))

  return (
    <>
      <ITCompanyHero {...config.hero} />
      <CityHubTrustLine text={config.trustLine} />
      <CityHubPainPoints {...config.painPoints} />
      <CityHubServices
        title={config.services.title}
        description={config.services.description}
        services={services}
      />
      <CityHubDifferentiators
        title={config.differentiators.title}
        items={config.differentiators.items}
      />
      <CityHubProcess title={config.process.title} steps={config.process.steps} />
      <CityHubTechStack title={config.techStack.title} tabs={config.techStack.tabs} />
      {config.caseStudy ? <CityHubCaseStudies {...config.caseStudy} /> : null}
      <CityHubFaqSection title={config.faq.title} faqs={config.faq.items} />
      {config.finalCta ? (
        <CityFinalCta title={config.finalCta.title} description={config.finalCta.description} ctaLabel={config.finalCta.ctaLabel ?? config.hero.ctaLabel} />
      ) : null}
    </>
  )
}
