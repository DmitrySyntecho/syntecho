import type { Metadata } from 'next'
import { Minus } from 'lucide-react'
import { PageHero } from '@/components/redesign/kit/page-hero'
import { Section, FeatureGrid, CheckList, CtaBand, CtaLink } from '@/components/redesign/kit/blocks'
import { Reveal } from '@/components/redesign/motion'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  openGraph: {
    title: 'AI Automation Cost Guide | Implementation Pricing | Syntecho',
    description: 'AI automation cost breakdown and pricing guide for businesses looking to streamline operations with practical AI-driven automation.',
    url: '/resources/ai-automation-cost',
    siteName: 'Syntecho',
    type: 'website',
    images: ogImage('AI Automation Cost Guide | Implementation Pricing | Syntecho', '/resources/ai-automation-cost'),
  },
  alternates: {
    canonical: '/resources/ai-automation-cost',
  },
  title: 'AI Automation Cost Guide | Implementation Pricing | Syntecho',
  description: 'AI automation cost breakdown and pricing guide for businesses looking to streamline operations with practical AI-driven automation.',
  keywords: 'ai automation cost, automation cost, ai automation pricing, automation implementation cost, workflow automation pricing',
}

const tiers = [
  { title: 'Basic Automation', range: '$10,000 – $30,000', details: ['simple workflows', 'limited integrations', 'basic AI usage'] },
  { title: 'Mid-Level Systems', range: '$30,000 – $80,000', details: ['multiple workflows', 'CRM/ERP integrations', 'data processing'] },
  { title: 'Advanced AI Systems', range: '$80,000+', details: ['multi-system automation', 'advanced logic', 'predictive workflows'] },
]

const examples = [
  { title: 'Lead Qualification System', range: '$20k – $50k' },
  { title: 'Customer Support Automation', range: '$25k – $60k' },
  { title: 'Operations Workflow Automation', range: '$40k – $90k' },
  { title: 'AI Reporting + Insights', range: '$30k – $70k' },
]

const related = [
  { title: 'AI Automation Services', href: '/services/ai-automation-services', description: 'Design and implement practical AI automation systems that reduce manual work and improve operations.' },
  { title: 'API Integration Services', href: '/services/api-integration-services', description: 'Connect your systems so automation can flow data between platforms seamlessly.' },
  { title: 'Custom Software Development', href: '/services/custom-software-development-services', description: 'Build complete platforms that integrate AI automation as a core capability.' },
  { title: 'Sales Automation System', href: '/solutions/sales-automation-system', description: 'AI-powered sales pipeline management, lead qualification, and deal acceleration.' },
  { title: 'Operations Management System', href: '/solutions/operations-management-system', description: 'Automate order fulfillment, scheduling, and operational workflows end-to-end.' },
  { title: 'Custom Software vs. SaaS', href: '/comparisons/custom-software-vs-saas', description: 'Compare building custom automation to using off-the-shelf SaaS tools.' },
]

export default function AIAutomationCost() {
  return (
    <>
      <script type="application/ld+json">
        {JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'Article',
          headline: 'AI Automation Cost Guide',
          description: 'AI automation cost breakdown for businesses looking to streamline operations with practical AI automation.',
        })}
      </script>
      <main>
        <PageHero
          kicker="Resources"
          title="How Much Does AI Automation Cost?"
          description={
            <div className="flex flex-col gap-4">
              <p>AI automation can cost anywhere from $10,000 to $100,000+, depending on the complexity of workflows, integrations, and business logic.</p>
              <p>This guide breaks down real pricing, examples, and what actually drives cost.</p>
            </div>
          }
          cta={{ label: 'Calculate Your Cost', href: '/tools/software-cost-calculator' }}
          secondary={{ label: 'Talk to Our Team', href: '/contact' }}
        />

        <Section tone="white" kicker="Pricing" title="AI Automation Cost Breakdown">
          <div className="grid gap-4 md:grid-cols-3">
            {tiers.map((item, i) => (
              <Reveal key={item.title} from="up" delay={i * 0.08}>
                <div className="rd-card rd-card-light flex h-full flex-col gap-4 p-6">
                  <h3 className="rd-h3">{item.title}</h3>
                  <p className="text-[26px] font-medium leading-none tracking-[-0.02em]" style={{ color: 'var(--rd-accent)' }}>
                    {item.range}
                  </p>
                  <ul className="flex flex-col gap-2 border-t pt-4" style={{ borderColor: 'var(--rd-line)' }}>
                    {item.details.map((detail) => (
                      <li key={detail} className="rd-body flex gap-2" style={{ color: 'var(--rd-text-2)' }}>
                        <span style={{ color: 'var(--rd-accent)' }}>•</span> {detail}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </Section>

        <Section tone="paper" kicker="Examples" title="Real AI Automation Examples">
          <div className="grid gap-4 md:grid-cols-2">
            {examples.map((item, i) => (
              <Reveal key={item.title} from={i % 2 === 0 ? 'left' : 'right'} delay={Math.floor(i / 2) * 0.08}>
                <div className="rd-card rd-card-light flex h-full flex-col gap-3 p-6">
                  <h3 className="rd-h3">{item.title}</h3>
                  <p className="text-[22px] font-medium tracking-[-0.02em]" style={{ color: 'var(--rd-accent)' }}>
                    {item.range}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </Section>

        <Section tone="white" kicker="Cost drivers" title="What Impacts AI Automation Cost">
          <CheckList
            items={['number of systems integrated', 'workflow complexity', 'data volume', 'AI model usage', 'level of automation']}
          />
        </Section>

        <Section tone="paper" kicker="Honest advice" title="When You Don't Need AI Automation">
          <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
            <ul className="flex flex-col border-t" style={{ borderColor: 'var(--rd-line)' }}>
              {['if your processes are simple', 'if automation can be done without AI', 'if data is not structured'].map((item) => (
                <li key={item} className="flex items-start gap-4 border-b py-4 text-[16px]" style={{ borderColor: 'var(--rd-line)', color: 'var(--rd-text)' }}>
                  <Minus className="mt-0.5 h-4 w-4 flex-none" style={{ color: 'var(--rd-text-3)' }} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <p className="border-l-2 pl-6 text-[22px] font-medium leading-snug tracking-[-0.015em]" style={{ borderColor: 'var(--rd-accent)', color: 'var(--rd-text)' }}>
              AI should be used only where it adds leverage.
            </p>
          </div>
        </Section>

        <Section tone="white" kicker="Related" title="Related Services, Solutions & Tools">
          <FeatureGrid items={related} />
        </Section>

        <CtaBand
          title="Ready to Discuss Your Automation Project?"
          text="Let's talk about your specific automation needs and create a customized proposal."
          action={<CtaLink href="/contact">Schedule Discovery Call</CtaLink>}
        />
      </main>
    </>
  )
}
