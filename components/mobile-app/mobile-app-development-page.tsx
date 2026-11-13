'use client'

import Link from 'next/link'
import {
  Activity,
  ArrowRight,
  BarChart3,
  Bot,
  Briefcase,
  Building2,
  Cloud,
  CreditCard,
  Globe,
  GraduationCap,
  Landmark,
  MonitorCog,
  Settings,
  Shield,
  ShoppingCart,
  Sparkles,
  Stethoscope,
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
import { FadeIn } from '@/components/fade-in'

export type MobileAppServiceIconKey =
  | 'activity'
  | 'bar-chart-3'
  | 'bot'
  | 'briefcase'
  | 'building-2'
  | 'cloud'
  | 'credit-card'
  | 'globe'
  | 'graduation-cap'
  | 'landmark'
  | 'monitor-cog'
  | 'settings'
  | 'shield'
  | 'shopping-cart'
  | 'sparkles'
  | 'stethoscope'
  | 'users'

interface MobileAppServiceCard extends Omit<CityHubServiceCard, 'icon'> {
  icon: MobileAppServiceIconKey | CityHubServiceCard['icon']
}

const mobileAppServiceIcons = {
  activity: Activity,
  'bar-chart-3': BarChart3,
  bot: Bot,
  briefcase: Briefcase,
  'building-2': Building2,
  cloud: Cloud,
  'credit-card': CreditCard,
  globe: Globe,
  'graduation-cap': GraduationCap,
  landmark: Landmark,
  'monitor-cog': MonitorCog,
  settings: Settings,
  shield: Shield,
  'shopping-cart': ShoppingCart,
  sparkles: Sparkles,
  stethoscope: Stethoscope,
  users: Users,
} satisfies Record<MobileAppServiceIconKey, CityHubServiceCard['icon']>

export interface MobileAppDevelopmentPageConfig {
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
    items: MobileAppServiceCard[]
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

export function MobileAppDevelopmentPage({
  config,
}: {
  config: MobileAppDevelopmentPageConfig
}) {
  const services = config.services.items.map((service) => ({
    ...service,
    icon: typeof service.icon === 'string' ? mobileAppServiceIcons[service.icon] : service.icon,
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
        title={config.techStack.title}
        description={config.techStack.description}
        tabs={config.techStack.tabs}
      />
      <CityHubCaseStudies {...config.caseStudy} />
      <CityHubFaqSection title={config.faq.title} faqs={config.faq.items} />
      {config.finalCta ? (
        <section className="border-t border-border/30 py-20">
          <div className="mx-auto max-w-7xl px-6">
            <FadeIn className="rounded-2xl border border-border/50 bg-gradient-to-r from-primary/10 to-primary/5 p-10 lg:p-14">
              <h2 className="text-3xl font-bold text-foreground text-balance lg:text-4xl">
                {config.finalCta.title}
              </h2>
              <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted-foreground">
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
              </div>
            </FadeIn>
          </div>
        </section>
      ) : null}
    </>
  )
}
