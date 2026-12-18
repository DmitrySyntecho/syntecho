'use client'

import { CityFinalCta } from '@/components/city/city-final-cta'
import {
  ArrowRight,
  BarChart3,
  Bot,
  Cloud,
  Database,
  Shield,
  Workflow,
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

export type EnterpriseServiceIconKey =
  | 'workflow'
  | 'cloud'
  | 'bar-chart-3'
  | 'bot'
  | 'shield'
  | 'database'

interface EnterpriseServiceCard extends Omit<CityHubServiceCard, 'icon'> {
  icon: EnterpriseServiceIconKey | CityHubServiceCard['icon']
}

const enterpriseServiceIcons = {
  workflow: Workflow,
  cloud: Cloud,
  'bar-chart-3': BarChart3,
  bot: Bot,
  shield: Shield,
  database: Database,
} satisfies Record<EnterpriseServiceIconKey, CityHubServiceCard['icon']>

export interface EnterpriseSoftwareDevelopmentPageConfig {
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
    items: EnterpriseServiceCard[]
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

export function EnterpriseSoftwareDevelopmentPage({
  config,
}: {
  config: EnterpriseSoftwareDevelopmentPageConfig
}) {
  const services = config.services.items.map((service) => ({
    ...service,
    icon: typeof service.icon === 'string' ? enterpriseServiceIcons[service.icon] : service.icon,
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
