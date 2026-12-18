import {
  BarChart3,
  Blocks,
  Briefcase,
  Building2,
  Calculator,
  Cloud,
  Code2,
  Database,
  Plug,
  ShoppingCart,
} from 'lucide-react'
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
import { Section, FeatureGrid, CtaBand, CtaLink } from '@/components/redesign/kit/blocks'

export interface OdooIntegrationOffering {
  title: string
  description: string
}

export interface OdooIntegrationPageConfig {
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
  businessServices?: {
    title: string
    description: string
    items: CityHubServiceCard[]
  }
  painPoints?: {
    title: string
    description: string
    items: CityHubPainPoint[]
    footer: string
  }
  odooServices?: {
    title: string
    description: string
    items: OdooIntegrationOffering[]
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

const offeringIcons = [Code2, Blocks, Plug, ShoppingCart, BarChart3, Database] as const

export function OdooIntegrationPage({ config }: { config: OdooIntegrationPageConfig }) {
  return (
    <>
      <ITCompanyHero {...config.hero} />
      <CityHubTrustLine text={config.trustLine} />
      {config.painPoints ? <CityHubPainPoints {...config.painPoints} /> : null}
      {config.businessServices ? (
        <CityHubServices
          title={config.businessServices.title}
          description={config.businessServices.description}
          services={config.businessServices.items}
        />
      ) : null}
      {config.odooServices ? (
        <Section
          tone={config.businessServices ? 'paper' : 'white'}
          kicker="Services"
          title={config.odooServices.title}
          lead={config.odooServices.description}
        >
          <FeatureGrid items={config.odooServices.items.map((item) => ({ title: item.title, description: item.description }))} />
        </Section>
      ) : null}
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
      />
    </>
  )
}

export const odooBusinessServiceIcons = {
  erp: Building2,
  netsuite: Briefcase,
  accounting: Calculator,
  analytics: BarChart3,
  cloud: Cloud,
  consulting: Briefcase,
}
