import type { Metadata } from 'next'
import { Check } from 'lucide-react'
import { PageHero } from '@/components/redesign/kit/page-hero'
import { Section, FeatureGrid, CheckList, CtaBand, CtaLink } from '@/components/redesign/kit/blocks'
import { Reveal } from '@/components/redesign/motion'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/comparisons/custom-software-vs-saas',
  },
  title: 'Custom Software vs. SaaS: Which Is Right for You? | Syntecho',
  description: 'Compare custom software vs SaaS solutions. Understand the tradeoffs in cost, flexibility, scalability, and control to make the right choice for your business.',
  keywords: 'custom software vs saas, custom software development, saas vs custom development, custom built software',
  openGraph: {
    images: ogImage('Custom Software vs SaaS Comparison | Syntecho', '/comparisons/custom-software-vs-saas'),
    title: 'Custom Software vs SaaS Comparison | Syntecho',
    description: 'Make an informed decision between custom software development and SaaS platforms.',
    type: 'website',
  },
}

const services = [
  { title: 'Custom Software Development', href: '/services/custom-software-development-services', description: 'Strategic software systems engineered around your business model and growth plans.' },
  { title: 'Sales Automation System', href: '/solutions/sales-automation-system', description: 'Custom revenue operations platform for pipeline management and deal acceleration.' },
  { title: 'Operations Management System', href: '/solutions/operations-management-system', description: 'Operational platform for order fulfillment, scheduling, and workflow automation.' },
  { title: 'Custom Software Pricing', href: '/resources/custom-software-development-cost', description: 'Understand the cost of custom software development and ROI potential.' },
]

const monoLabel = 'font-mono text-[12px] font-normal'

export default function CustomSoftwareVsSaaS() {
  return (
    <main>
      <PageHero
        title="Custom Software vs SaaS: What's the Right Choice?"
        description={
          <>
            <p>Choosing between custom software and SaaS can define how your business scales.</p>
            <p className="mt-4">This guide breaks down when each option makes sense — and when it doesn't.</p>
          </>
        }
        scene="compare"
      />

      <Section tone="white" title="Custom Software vs SaaS Comparison">
        <div className="grid gap-4 md:grid-cols-2">
          {[
            { title: 'Custom Software', items: ['built for your workflow', 'fully flexible', 'scalable', 'higher upfront cost'] },
            { title: 'SaaS', items: ['fast to deploy', 'lower upfront cost', 'limited customization', 'depends on external tools'] },
          ].map((col, c) => (
            <Reveal key={col.title} from={c === 0 ? 'left' : 'right'}>
              <div className="rd-card rd-card-light flex h-full flex-col gap-4 p-6 md:p-8">
                <h3 className="rd-h3">{col.title}</h3>
                <ul className="flex flex-col">
                  {col.items.map((item, i) => (
                    <li key={i} className="flex items-start gap-3 border-b py-3 text-[16px] leading-snug last:border-b-0" style={{ borderColor: 'var(--rd-line)', color: 'var(--rd-text-2)' }}>
                      <Check className="mt-0.5 h-4 w-4 flex-none" style={{ color: 'var(--rd-accent)' }} />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal from="up">
          <div className="overflow-x-auto rounded-[20px] border bg-white" style={{ borderColor: 'var(--rd-line)' }}>
            <table className="w-full border-collapse text-left text-[14px] md:text-[15px]">
              <thead>
                <tr className="border-b" style={{ borderColor: 'var(--rd-line)', color: 'var(--rd-text-3)' }}>
                  <th className={`px-3 py-4 md:px-6 ${monoLabel}`}>Aspect</th>
                  <th className={`px-3 py-4 md:px-6 ${monoLabel}`} style={{ color: 'var(--rd-accent)' }}>Custom Software</th>
                  <th className={`px-3 py-4 md:px-6 ${monoLabel}`}>SaaS</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { aspect: 'Initial Cost', custom: '$75K - $500K+', saas: '$100 - $10K/month' },
                  { aspect: 'Implementation Time', custom: '3 - 18+ months', saas: 'Weeks to months' },
                  { aspect: 'Customization', custom: 'Unlimited flexibility', saas: 'Limited to platform' },
                  { aspect: 'Integration', custom: 'Custom integrations', saas: 'Pre-built APIs' },
                  { aspect: 'Scalability', custom: 'Built for your scale', saas: 'Provider manages' },
                  { aspect: 'Ownership', custom: 'Full IP ownership', saas: 'Vendor dependent' },
                ].map((row, i) => (
                  <tr key={i} className="border-b last:border-b-0" style={{ borderColor: 'var(--rd-line)' }}>
                    <td className="px-3 py-4 md:px-6 font-medium" style={{ color: 'var(--rd-text)' }}>{row.aspect}</td>
                    <td className="px-3 py-4 md:px-6" style={{ color: 'var(--rd-text-2)' }}>{row.custom}</td>
                    <td className="px-3 py-4 md:px-6" style={{ color: 'var(--rd-text-2)' }}>{row.saas}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Reveal>
      </Section>

      <section className="rd rd-paper py-24 md:py-28">
        <div className="rd-container grid gap-12 md:grid-cols-2 md:gap-16">
          <Reveal from="left" className="flex flex-col gap-6">
            <h2 className="rd-h2">When SaaS Makes Sense</h2>
            <CheckList cols={1} items={['early-stage business', 'simple workflows', 'low operational complexity']} />
          </Reveal>
          <Reveal from="right" className="flex flex-col gap-6">
            <h2 className="rd-h2">When Custom Software Makes Sense</h2>
            <CheckList cols={1} items={['complex operations', 'multiple systems', 'need automation', 'scaling business']} />
          </Reveal>
        </div>
      </section>

      <Section tone="white" title="Real Business Scenarios">
        <div className="grid gap-4 md:grid-cols-3">
          {[
            { title: 'Example 1', desc: 'Startup using HubSpot → SaaS is enough' },
            { title: 'Example 2', desc: 'Service business with operations + CRM + reporting → Custom system needed' },
            { title: 'Example 3', desc: 'Company scaling with multiple tools → Custom integration layer required' },
          ].map((item, i) => (
            <Reveal key={i} from={i === 0 ? 'left' : i === 2 ? 'right' : 'up'}>
              <div className="rd-card rd-card-light flex h-full flex-col gap-3 p-6">
                <h3 className="font-mono text-[13px] font-normal" style={{ color: 'var(--rd-accent)' }}>{item.title}</h3>
                <p className="text-[18px] leading-snug" style={{ color: 'var(--rd-text)' }}>{item.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section tone="dark" title="The Hybrid Approach (Most Common)">
        <div className="flex max-w-[760px] flex-col gap-6">
          <p className="rd-lead" style={{ color: 'var(--rd-on-dark-2)' }}>Most businesses use:</p>
          <CheckList dark cols={1} items={['SaaS tools for standard needs', 'Custom software to connect and automate']} />
          <p className="border-l-2 pl-5 text-[20px] leading-snug text-white" style={{ borderColor: 'var(--rd-accent-soft)' }}>
            This creates a scalable system without replacing everything.
          </p>
        </div>
      </Section>

      <Section tone="white" title="Explore Our Services">
        <FeatureGrid cols={2} items={services} />
      </Section>

      <Section
        tone="paper"
        title="Not Sure What You Need?"
        lead="We'll map your current systems and recommend the right approach."
        aside={<CtaLink href="/tools/ai-readiness-assessment">Start Free Assessment</CtaLink>}
      />

      <Section tone="white" title="The Real Difference">
        <div className="flex max-w-[760px] flex-col gap-4">
          <p className="text-[22px] leading-snug md:text-[26px]" style={{ color: 'var(--rd-text)' }}>SaaS gives you tools.</p>
          <p className="text-[22px] leading-snug md:text-[26px]" style={{ color: 'var(--rd-accent)' }}>Custom software gives you a system.</p>
          <p className="mt-4 border-l-2 pl-5 text-[18px] leading-snug" style={{ borderColor: 'var(--rd-accent)', color: 'var(--rd-text-2)' }}>
            If your business depends on operations, not just marketing — systems win.
          </p>
        </div>
      </Section>

      <Section tone="paper" title="Related Services">
        <FeatureGrid cols={2} items={services} />
      </Section>

      <CtaBand
        title="Not Sure Which Path Is Right?"
        text="Our experts can help you evaluate options and design the right solution for your business."
        action={<CtaLink href="/contact">Schedule Strategy Session</CtaLink>}
      />
    </main>
  )
}
