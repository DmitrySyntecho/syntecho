import { CityHubCaseStudies, type CityHubCaseStudiesProps } from '@/components/city/city-hub-case-studies'
import { CityHubCta, type CityHubCtaProps } from '@/components/city/city-hub-cta'
import {
  CityHubDifferentiators,
  type CityHubDifferentiator,
} from '@/components/city/city-hub-differentiators'
import { CityHubFaqSection, type CityHubFaq } from '@/components/city/city-hub-faq'
import { CityHubHero, type CityHubHeroProps } from '@/components/city/city-hub-hero'
import { CityHubPainPoints, type CityHubPainPointsProps } from '@/components/city/city-hub-pain-points'
import { CityHubProcess, type CityHubProcessStep } from '@/components/city/city-hub-process'
import { CityHubServices, type CityHubServicesProps } from '@/components/city/city-hub-services'
import { CityHubTechStack, type CityHubTechTab } from '@/components/city/city-hub-tech-stack'
import { CityHubTrustLine } from '@/components/city/city-hub-trust-line'

export interface CityHubPageContent {
  hero: CityHubHeroProps
  trustLine: string
  painPoints: CityHubPainPointsProps
  services: CityHubServicesProps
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
  caseStudies: CityHubCaseStudiesProps
  faq: {
    title: string
    items: CityHubFaq[]
  }
  cta: CityHubCtaProps
}

export function CityHubPage({ content }: { content: CityHubPageContent }) {
  return (
    <>
      <CityHubHero {...content.hero} />
      <CityHubTrustLine text={content.trustLine} />
      <CityHubPainPoints {...content.painPoints} />
      <CityHubServices {...content.services} />
      <CityHubDifferentiators
        title={content.differentiators.title}
        items={content.differentiators.items}
      />
      <CityHubProcess title={content.process.title} steps={content.process.steps} />
      <CityHubTechStack title={content.techStack.title} tabs={content.techStack.tabs} />
      <CityHubCaseStudies {...content.caseStudies} />
      <CityHubFaqSection title={content.faq.title} faqs={content.faq.items} />
      <CityHubCta {...content.cta} />
    </>
  )
}
