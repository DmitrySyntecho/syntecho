import { Briefcase, Building2, Cloud, LifeBuoy, Shield, Users } from 'lucide-react'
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
import { CityHubCta, type CityHubCtaProps } from '@/components/city/city-hub-cta'

export interface ITCompanyPageConfig {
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
  caseStudies: CityHubCaseStudiesProps
  faq: {
    title: string
    items: CityHubFaq[]
  }
  cta: CityHubCtaProps
}

export function buildITCompanyServices(citySlug: string): CityHubServiceCard[] {
  return [
    {
      title: 'IT Services',
      description:
        'Support infrastructure, business applications, integrations, monitoring, maintenance, and everyday technology operations.',
      href: `/it-services/${citySlug}`,
      icon: LifeBuoy,
    },
    {
      title: 'IT Consulting',
      description:
        'Define technology strategy, architecture, modernization priorities, security requirements, and a practical implementation roadmap.',
      href: `/it-consulting/${citySlug}`,
      icon: Briefcase,
    },
    {
      title: 'IT Outsourcing',
      description:
        'Extend internal teams with experienced specialists who can implement, maintain, and improve business technology systems.',
      href: `/it-outsourcing/${citySlug}`,
      icon: Users,
    },
    {
      title: 'IT Security Services',
      description:
        'Protect applications, infrastructure, integrations, and sensitive organizational data from technology risks.',
      href: `/it-security-services/${citySlug}`,
      icon: Shield,
    },
    {
      title: 'Cloud Migration',
      description:
        'Move applications, infrastructure, and business data to secure, scalable, and resilient cloud environments.',
      href: `/cloud-migration/${citySlug}`,
      icon: Cloud,
    },
    {
      title: 'Enterprise Software Development',
      description:
        'Build organization-wide systems that connect departments, workflows, applications, and operational data.',
      href: `/enterprise-software-development/${citySlug}`,
      icon: Building2,
    },
  ]
}

export function ITCompanyPage({ config }: { config: ITCompanyPageConfig }) {
  return (
    <>
      <ITCompanyHero {...config.hero} />
      <CityHubTrustLine text={config.trustLine} />
      <CityHubPainPoints
        title={config.painPoints.title}
        description={config.painPoints.description}
        items={config.painPoints.items}
        footer={config.painPoints.footer}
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
      <CityHubCaseStudies {...config.caseStudies} />
      <CityHubFaqSection title={config.faq.title} faqs={config.faq.items} />
      <CityHubCta {...config.cta} />
    </>
  )
}
