'use client'

import { CityFinalCta } from '@/components/city/city-final-cta'
import {
  ArrowRight,
  Briefcase,
  Building2,
  Cloud,
  Lightbulb,
  Shield,
  Users,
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

export type ITConsultingServiceIconKey =
  | 'lightbulb'
  | 'briefcase'
  | 'users'
  | 'shield'
  | 'cloud'
  | 'building-2'

interface ITConsultingServiceCard extends Omit<CityHubServiceCard, 'icon'> {
  icon: ITConsultingServiceIconKey | CityHubServiceCard['icon']
}

const itConsultingServiceIcons = {
  lightbulb: Lightbulb,
  briefcase: Briefcase,
  users: Users,
  shield: Shield,
  cloud: Cloud,
  'building-2': Building2,
} satisfies Record<ITConsultingServiceIconKey, CityHubServiceCard['icon']>

export interface ITConsultingPageConfig {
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
    items: ITConsultingServiceCard[]
  }
  differentiators: {
    title: string
    items: CityHubDifferentiator[]
  }
  process: {
    title: string
    description?: string
    steps: CityHubProcessStep[]
  }
  expertise: {
    title: string
    description?: string
    tabs: CityHubTechTab[]
  }
  caseStudy: CityHubCaseStudiesProps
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

export function ITConsultingPage({ config }: { config: ITConsultingPageConfig }) {
  const services = config.services.items.map((service) => ({
    ...service,
    icon:
      typeof service.icon === 'string' ? itConsultingServiceIcons[service.icon] : service.icon,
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
      <CityHubProcess
        title={config.process.title}
        description={config.process.description}
        steps={config.process.steps}
      />
      <CityHubTechStack
        title={config.expertise.title}
        description={config.expertise.description}
        tabs={config.expertise.tabs}
      />
      <CityHubCaseStudies {...config.caseStudy} />
      <CityHubFaqSection title={config.faq.title} faqs={config.faq.items} />
      {config.finalCta ? (
        <CityFinalCta title={config.finalCta.title} description={config.finalCta.description} ctaLabel={config.finalCta.ctaLabel ?? config.hero.ctaLabel} />
      ) : null}
    </>
  )
}
