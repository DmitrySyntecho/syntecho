import Link from 'next/link'
import {
  ArrowRight,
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
import { FadeIn } from '@/components/fade-in'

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
        <section className="border-t border-border/30 py-20">
          <div className="mx-auto max-w-7xl px-6">
            <FadeIn>
              <span className="text-sm font-medium uppercase tracking-[0.2em] text-primary">Services</span>
              <h2 className="mt-4 text-3xl font-bold text-foreground text-balance">
                {config.odooServices.title}
              </h2>
              <p className="mt-3 text-lg text-muted-foreground">{config.odooServices.description}</p>
            </FadeIn>

            <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {config.odooServices.items.map((item, index) => {
                const Icon = offeringIcons[index % offeringIcons.length]

                return (
                  <FadeIn key={item.title} delay={index * 40}>
                    <div className="flex h-full flex-col rounded-xl border border-border/50 bg-background/50 p-6">
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                        <Icon className="h-5 w-5 text-primary" />
                      </div>
                      <h3 className="mt-4 font-bold text-foreground">{item.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                        {item.description}
                      </p>
                    </div>
                  </FadeIn>
                )
              })}
            </div>
          </div>
        </section>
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
      <section className="border-t border-border/30 py-20">
        <div className="mx-auto max-w-7xl px-6">
          <FadeIn className="rounded-2xl border border-border/50 bg-gradient-to-r from-primary/10 to-primary/5 p-10 lg:p-14">
            <h2 className="text-3xl font-bold text-foreground text-balance lg:text-4xl">
              {config.finalCta.title}
            </h2>
            <p className="mt-4 max-w-3xl text-lg leading-relaxed text-muted-foreground">
              {config.finalCta.description}
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3 text-base font-medium text-primary-foreground transition-all hover:bg-primary/90 hover:shadow-lg hover:shadow-primary/25"
              >
                {config.finalCta.ctaLabel ?? config.hero.ctaLabel}
                <ArrowRight className="h-5 w-5" />
              </Link>
              <Link
                href="/work"
                className="inline-flex items-center gap-2 rounded-xl border border-primary/30 bg-background/80 px-6 py-3 text-base font-medium text-foreground transition-all hover:border-primary/50 hover:bg-primary/5"
              >
                View Case Studies
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>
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
