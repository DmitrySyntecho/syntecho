// Rebuild trigger — deploy
import { HeroSection } from '@/components/home/hero-section'
import { ClientLogoBanner } from '@/components/client-logo-banner'
import { IntegrationsSection } from '@/components/home/integrations-section'
import { ProblemSection } from '@/components/home/problem-section'
import { SolutionSection } from '@/components/home/solution-section'
import { ServicesGridSection } from '@/components/home/services-grid-section'
import { IndustriesSection } from '@/components/home/industries-section'
import { ProcessSection } from '@/components/home/process-section'
import { FAQSection } from '@/components/home/faq-section'
import { CTASection } from '@/components/home/cta-section'

export const metadata = {
  title: { absolute: 'Custom Software Development Company | Syntecho' },
  description: 'Syntecho is a custom software development company specializing in web development, AI solutions, IT consulting, and ERP integrations for growing businesses.',
  keywords: 'custom software development company, software development company, custom software development, software development services, software development agency',
  alternates: {
    canonical: 'https://www.syntecho.com',
  },
  openGraph: {
    title: 'Custom Software Development Company | Syntecho',
    description: 'Syntecho is a custom software development company specializing in web development, AI solutions, IT consulting, and ERP integrations for growing businesses.',
    type: 'website',
    url: 'https://www.syntecho.com',
  },
}

export default function HomePage() {
  return (
    <>
      {/* 1. Hero */}
      <HeroSection />
      {/* 1a. Client Logo Banner */}
      <ClientLogoBanner />
      {/* 2. Trust Bar / Integrations icon grid */}
      <IntegrationsSection />
      {/* 3. Problem Statement */}
      <ProblemSection />
      {/* 4. Solution Statement */}
      <SolutionSection />
      {/* 5. Core Services Grid (8 cards) */}
      <ServicesGridSection />
      {/* 6. Industries Snapshot */}
      <IndustriesSection />
      {/* 7. How We Work */}
      <ProcessSection />
      {/* 8. FAQ */}
      <FAQSection />
      {/* 9. Final CTA */}
      <CTASection />
    </>
  )
}
