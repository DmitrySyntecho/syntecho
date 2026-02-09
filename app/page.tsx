import { HeroSection } from '@/components/home/hero-section'
import { ProblemSection } from '@/components/home/problem-section'
import { TechSection } from '@/components/home/tech-section'
import { CapabilitiesSection } from '@/components/home/capabilities-section'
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
      {/* 2. What We Build (systems, not apps) */}
      <ProblemSection />
      {/* 3. Platforms We Work With */}
      <TechSection />
      {/* 4. Core Services Overview */}
      <CapabilitiesSection />
      {/* 5. AI Automation Highlight */}
      <AITeaserSection />
      {/* 6. Industries Snapshot */}
      <IndustriesSection />
      {/* 7. How We Work (short) */}
      <ProcessSection />
      {/* 8. Case Studies Preview */}
      <ProofSection />
      {/* 9. Final CTA */}
      <CTASection />
    </>
  )
}
