import Link from 'next/link'
import type { Metadata } from 'next'
import { SoftwareProjectEstimator } from '@/components/estimator/software-project-estimator'
import { PageHero } from '@/components/redesign/kit/page-hero'
import { Section, FeatureGrid, CheckList, CtaLink } from '@/components/redesign/kit/blocks'
import { Reveal } from '@/components/redesign/motion'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  openGraph: {
    title: 'Software Cost Calculator | Syntecho',
    description: 'Calculate the cost of your custom software development project with our interactive cost calculator.',
    url: '/tools/software-cost-calculator',
    siteName: 'Syntecho',
    type: 'website',
    images: ogImage('Software Cost Calculator | Syntecho', '/tools/software-cost-calculator'),
  },
  alternates: {
    canonical: '/tools/software-cost-calculator',
  },
  title: 'Software Cost Calculator | Syntecho',
  description: 'Calculate the cost of your custom software development project with our interactive cost calculator.',
}

export default function SoftwareCostCalculator() {
  return (
    <main>
      <PageHero
        title="Software Development Cost Calculator"
        description="Get an instant estimate for your custom software project."
        scene="tools"
      />

      <section className="rd rd-paper py-16 md:py-24">
        <div className="rd-container">
          <div className="rounded-[24px] bg-white p-2 md:p-8" style={{ boxShadow: '0 0 0 1px var(--rd-line) inset, 0 30px 70px -50px rgba(45,22,110,0.45)' }}>
            <SoftwareProjectEstimator mode="full" />
          </div>
        </div>
      </section>

      <section className="rd rd-white py-24 md:py-28">
        <div className="rd-container grid grid-cols-1 gap-16 md:grid-cols-2 md:gap-20">
          <Reveal from="left" className="flex flex-col gap-6">
            <h2 className="rd-h2">How It Works</h2>
            <ol className="flex flex-col border-t" style={{ borderColor: 'var(--rd-line)', color: 'var(--rd-text-2)' }}>
              <li className="flex gap-4 border-b py-4 text-[16px] leading-snug" style={{ borderColor: 'var(--rd-line)' }}>
                <span className="font-mono text-[13px] leading-6" style={{ color: 'var(--rd-accent)' }}>1.</span>
                <span>Answer questions about your <Link href="/services/custom-software-development-services" className="underline underline-offset-4" style={{ color: 'var(--rd-accent)' }}>custom software</Link> scope and complexity</span>
              </li>
              <li className="flex gap-4 border-b py-4 text-[16px] leading-snug" style={{ borderColor: 'var(--rd-line)' }}>
                <span className="font-mono text-[13px] leading-6" style={{ color: 'var(--rd-accent)' }}>2.</span>
                <span>Provide details on timeline, team requirements, and <Link href="/services/api-integration-services" className="underline underline-offset-4" style={{ color: 'var(--rd-accent)' }}>integrations</Link></span>
              </li>
              <li className="flex gap-4 border-b py-4 text-[16px] leading-snug" style={{ borderColor: 'var(--rd-line)' }}>
                <span className="font-mono text-[13px] leading-6" style={{ color: 'var(--rd-accent)' }}>3.</span>
                <span>Get an instant cost estimate based on industry standards</span>
              </li>
              <li className="flex gap-4 border-b py-4 text-[16px] leading-snug" style={{ borderColor: 'var(--rd-line)' }}>
                <span className="font-mono text-[13px] leading-6" style={{ color: 'var(--rd-accent)' }}>4.</span>
                <span>Schedule a consultation to refine your <Link href="/services/custom-software-development-services" className="underline underline-offset-4" style={{ color: 'var(--rd-accent)' }}>custom software development</Link> project</span>
              </li>
            </ol>
          </Reveal>

          <Reveal from="right" className="flex flex-col gap-6">
            <h2 className="rd-h2">Next Steps</h2>
            <p className="rd-lead" style={{ color: 'var(--rd-text-2)' }}>
              After getting your estimate, our team will:
            </p>
            <CheckList
              cols={1}
              items={[
                'Review your project requirements in detail',
                'Provide a refined scope and timeline',
                'Discuss team composition and engagement model',
                'Answer any questions about the project',
              ]}
            />
            <div className="pt-2">
              <CtaLink href="/contact">Schedule a Call</CtaLink>
            </div>
          </Reveal>
        </div>
      </section>

      <Section tone="paper" title="Explore Services & Solutions">
        <FeatureGrid
          items={[
            { title: 'Custom Software Development', href: '/services/custom-software-development-services', description: 'Strategic software systems engineered around your business model and growth trajectory.' },
            { title: 'AI Automation Services', href: '/services/ai-automation-services', description: 'Build AI-driven automation into your custom software to reduce manual work at scale.' },
            { title: 'Sales Automation System', href: '/solutions/sales-automation-system', description: 'Custom revenue operations platform for pipeline management and deal acceleration.' },
            { title: 'Operations Management System', href: '/solutions/operations-management-system', description: 'Custom platform for order fulfillment, scheduling, and end-to-end operations.' },
            { title: 'Software Development Cost Guide', href: '/resources/custom-software-development-cost', description: 'Detailed breakdown of what factors into custom software pricing and budget planning.' },
            { title: 'Custom Software vs. SaaS', href: '/comparisons/custom-software-vs-saas', description: 'Compare building custom to using off-the-shelf software and when each approach makes sense.' },
          ]}
        />
      </Section>
    </main>
  )
}
