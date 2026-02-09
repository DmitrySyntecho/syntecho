import { HeroSection } from '@/components/home/hero-section'
import { ProblemSection } from '@/components/home/problem-section'
import { CapabilitiesSection } from '@/components/home/capabilities-section'
import { AITeaserSection } from '@/components/home/ai-teaser-section'
import { IndustriesSection } from '@/components/home/industries-section'
import { ProcessSection } from '@/components/home/process-section'
import { TechSection } from '@/components/home/tech-section'
import { ProofSection } from '@/components/home/proof-section'
import { EngagementSection } from '@/components/home/engagement-section'
import { CTASection } from '@/components/home/cta-section'

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ProblemSection />
      <CapabilitiesSection />
      <AITeaserSection />
      <IndustriesSection />
      <ProcessSection />
      <TechSection />
      <ProofSection />
      <EngagementSection />
      <CTASection />
    </>
  )
}
