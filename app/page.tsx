// Rebuild trigger
import { HeroSection } from '@/components/home/hero-section'
import { WhenCustomSoftwareSection } from '@/components/home/when-custom-software-section'
import { WhatWeBuildSection } from '@/components/home/what-we-build-section'
import { CostOverviewSection } from '@/components/home/cost-overview-section'
import { WhyProjectsFailSection } from '@/components/home/why-projects-fail-section'
import { IntegrationsSection } from '@/components/home/integrations-section'
import { ProblemSection } from '@/components/home/problem-section'
import { SolutionSection } from '@/components/home/solution-section'
import { SystemsArchitectureSection } from '@/components/home/systems-architecture-section'
import { DashboardOutcomeSection } from '@/components/home/dashboard-outcome-section'
import { AIAutomationArchitectureSection } from '@/components/home/ai-automation-architecture-section'
import { IntegrationArchitectureSection } from '@/components/home/integration-architecture-section'
import { CapabilitiesSection } from '@/components/home/capabilities-section'
import { EstimatorTeaserSection } from '@/components/home/estimator-teaser-section'
import { PremiumPositioningSection } from '@/components/home/premium-positioning-section'
import { NavigationHubSection } from '@/components/home/navigation-hub-section'
import { AITeaserSection } from '@/components/home/ai-teaser-section'
import { IndustriesSection } from '@/components/home/industries-section'
import { ProcessSection } from '@/components/home/process-section'
import { ProofSection } from '@/components/home/proof-section'
import { ResourcesSection } from '@/components/home/resources-section'
import { FAQSection } from '@/components/home/faq-section'
import { CTASection } from '@/components/home/cta-section'

export const metadata = {
  title: 'Custom Software Development Company | AI Automation & ERP Solutions | Syntecho',
  description: 'Custom software development company helping businesses build scalable systems, automate operations, and integrate AI-driven solutions.',
  keywords: 'custom software development, software development company, custom software development services, ai software development company, erp consulting, business automation',
  openGraph: {
    title: 'Custom Software Development Company | AI Automation & ERP Solutions | Syntecho',
    description: 'Custom software development company helping businesses build scalable systems, automate operations, and integrate AI-driven solutions.',
    type: 'website',
    url: 'https://syntecho.dev',
  },
}

export default function HomePage() {
  return (
    <>
      {/* 1. Hero */}
      <HeroSection />
      {/* 1b. When Custom Software Is the Right Move */}
      <WhenCustomSoftwareSection />
      {/* 1c. What We Actually Build */}
      <WhatWeBuildSection />
      {/* 1d. How Much Does Custom Software Cost? */}
      <CostOverviewSection />
      {/* 1e. Why Most Software Projects Fail */}
      <WhyProjectsFailSection />
      {/* 2. Trust Bar / Integrations icon grid */}
      <IntegrationsSection />
      {/* 3. Problem Statement */}
      <ProblemSection />
      {/* 4. Solution Statement */}
      <SolutionSection />
      {/* 4b. Interactive Systems Architecture */}
      <SystemsArchitectureSection />
      {/* 4c. Dashboard Outcome Visualization */}
      <DashboardOutcomeSection />
      {/* 4d. AI Automation Architecture */}
      <AIAutomationArchitectureSection />
      {/* 4e. Integration Architecture */}
      <IntegrationArchitectureSection />
      {/* 5. Core Services Overview */}
      <CapabilitiesSection />
      {/* 5b. Cost Estimator Teaser */}
      <EstimatorTeaserSection />
      {/* 6. Premium Positioning & Why Syntheco */}
      <PremiumPositioningSection />
      {/* 7. Navigation Hub (explore by interest) */}
      <NavigationHubSection />
      {/* 8. AI Automation Highlight */}
      <AITeaserSection />
      {/* 9. Industries Snapshot */}
      <IndustriesSection />
      {/* 10. How We Work (short) */}
      <ProcessSection />
      {/* 11. Case Studies Preview */}
      <ProofSection />
      {/* 12. Insights and Resources */}
      <ResourcesSection />
      {/* 13. FAQ */}
      <FAQSection />
      {/* 14. Final CTA */}
      <CTASection />
    </>
  )
}
