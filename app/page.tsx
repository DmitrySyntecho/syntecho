import { HeroSection } from '@/components/home/hero-section'
import { IntegrationsSection } from '@/components/home/integrations-section'
import { ProblemSection } from '@/components/home/problem-section'
import { TechSection } from '@/components/home/tech-section'
import { CapabilitiesSection } from '@/components/home/capabilities-section'
import { PremiumPositioningSection } from '@/components/home/premium-positioning-section'
import { AITeaserSection } from '@/components/home/ai-teaser-section'
import { IndustriesSection } from '@/components/home/industries-section'
import { ProcessSection } from '@/components/home/process-section'
import { ProofSection } from '@/components/home/proof-section'
import { CTASection } from '@/components/home/cta-section'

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
      {/* 6. Premium Positioning & Why Syntheco */}
      <PremiumPositioningSection />
      {/* 7. AI Automation Highlight */}
      <AITeaserSection />
      {/* 8. Industries Snapshot */}
      <IndustriesSection />
      {/* 9. How We Work (short) */}
      <ProcessSection />
      {/* 10. Case Studies Preview */}
      <ProofSection />
      {/* 11. Final CTA */}
      <CTASection />
    </>
  )
}
