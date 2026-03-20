import { HeroSection } from '@/components/home/hero-section'
import { IntegrationsSection } from '@/components/home/integrations-section'
import { ProblemSection } from '@/components/home/problem-section'
import { TechSection } from '@/components/home/tech-section'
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
  title: 'Systems Engineering Company | Business Infrastructure & Implementation | Syntecho',
  description: 'Systems engineering company specializing in sales, operations, finance, and AI automation systems. We analyze, design, and implement the infrastructure your business runs on.',
  keywords: 'systems engineering, business systems, implementation partner, automation systems, business infrastructure, enterprise systems',
  openGraph: {
    title: 'Systems Engineering Company | Syntecho',
    description: 'Expert systems engineering for business execution and automation.',
    type: 'website',
    url: 'https://syntecho.dev',
  },
}

export default function HomePage() {
  return (
    <>
      {/* 1. Hero */}
      <HeroSection />
      {/* 2. Integrations icon grid */}
      <IntegrationsSection />
      {/* 3. What We Build (systems, not apps) */}
      <ProblemSection />
      {/* 4. Platforms We Work With */}
      <TechSection />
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
