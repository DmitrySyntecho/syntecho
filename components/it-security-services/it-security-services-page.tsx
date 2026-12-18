import { ITCompanyHero } from '@/components/it-company/it-company-hero'
import {
  CityHubCaseStudies,
  type CityHubCaseStudiesProps,
} from '@/components/city/city-hub-case-studies'
import {
  CityHubDifferentiators,
  type CityHubDifferentiator,
} from '@/components/city/city-hub-differentiators'
import { CityHubFaqSection, type CityHubFaq } from '@/components/city/city-hub-faq'
import {
  CityHubPainPoints,
  type CityHubPainPoint,
} from '@/components/city/city-hub-pain-points'
import {
  CityHubProcess,
  type CityHubProcessStep,
} from '@/components/city/city-hub-process'
import {
  CityHubServices,
  type CityHubServiceCard,
} from '@/components/city/city-hub-services'
import {
  CityHubTechStack,
  type CityHubTechTab,
} from '@/components/city/city-hub-tech-stack'
import { CityHubTrustLine } from '@/components/city/city-hub-trust-line'
import type { CityHubTrustStat } from '@/components/city/city-hub-trust-stats'
import { CtaBand, CtaLink } from '@/components/redesign/kit/blocks'

export interface ITSecurityServicesPageConfig {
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
    footer?: string
  }
  services: {
    title: string
    description: string
    items: CityHubServiceCard[]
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
  techStack: {
    title: string
    description?: string
    tabs: CityHubTechTab[]
  }
  caseStudy?: CityHubCaseStudiesProps
  faq: {
    title: string
    items: CityHubFaq[]
  }
  finalCta: {
    title: string
    description: string
    ctaLabel?: string
  }
}

export function ITSecurityServicesPage({ config }: { config: ITSecurityServicesPageConfig }) {
  return (
    <>
      <ITCompanyHero {...config.hero} />
      <CityHubTrustLine text={config.trustLine} />
      <CityHubPainPoints
        title={config.painPoints.title}
        description={config.painPoints.description}
        items={config.painPoints.items}
        footer={config.painPoints.footer ?? ''}
      />
      <CityHubServices
        title={config.services.title}
        description={config.services.description}
        services={config.services.items}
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
        title={config.techStack.title}
        description={config.techStack.description}
        tabs={config.techStack.tabs}
      />
      {config.caseStudy ? <CityHubCaseStudies {...config.caseStudy} /> : null}
      <CityHubFaqSection title={config.faq.title} faqs={config.faq.items} />
      <CtaBand
        title={config.finalCta.title}
        text={config.finalCta.description}
        action={<CtaLink href="/contact">{config.finalCta.ctaLabel ?? config.hero.ctaLabel}</CtaLink>}
        secondary={{ label: 'View Case Studies', href: '/work' }}
        scene="it-security"
      />
    </>
  )
}
