import Link from 'next/link'
import type { Metadata } from 'next'
import { ArrowRight, Minus } from 'lucide-react'
import { PageHero } from '@/components/redesign/kit/page-hero'
import { Section, FeatureGrid, CheckList, CtaBand, CtaLink } from '@/components/redesign/kit/blocks'
import { Reveal } from '@/components/redesign/motion'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/resources/custom-software-development-cost',
  },
  title: 'How Much Does Custom Software Development Cost? | Syntecho',
  description: 'Custom software development costs range from $25K to $500K+ depending on scope and complexity. Use our free calculator to get a personalized project estimate.',
  keywords: 'custom software development cost, software development costs, software development pricing, how much does custom software cost',
  openGraph: {
    images: ogImage('Custom Software Development Cost Calculator | Syntecho', '/resources/custom-software-development-cost'),
    title: 'Custom Software Development Cost Calculator | Syntecho',
    description: 'Get an accurate cost estimate for your custom software project in minutes.',
    type: 'website',
  },
}

const examples = [
  { title: 'CRM + automation system', range: '$40K – $80K' },
  { title: 'ERP system for operations', range: '$80K – $150K' },
  { title: 'Client portal + integrations', range: '$30K – $70K' },
]

const related = [
  { title: 'Custom Software Development', href: '/services/custom-software-development-services', description: 'Strategic software systems engineered around your business model and growth trajectory.' },
  { title: 'Sales Automation System', href: '/solutions/sales-automation-system', description: 'Custom revenue operations platform for pipeline management and deal acceleration.' },
  { title: 'AI Automation Services', href: '/services/ai-automation-services', description: 'Automate workflows, reduce manual work, and improve consistency across operations.' },
  { title: 'Operations Management System', href: '/solutions/operations-management-system', description: 'Custom operations platform for order fulfillment, scheduling, and workflow automation.' },
  { title: 'Custom Software vs. SaaS', href: '/comparisons/custom-software-vs-saas', description: 'Not sure if custom is right for you? See how it compares to off-the-shelf software.' },
  { title: 'Software Cost Calculator', href: '/tools/software-cost-calculator', description: 'Get an instant personalized estimate based on your project scope and requirements.' },
]

export default function SoftwareCost() {
  return (
    <main>
      <PageHero
        kicker="Resources"
        title="How Much Does Custom Software Development Cost?"
        description={
          <div className="flex flex-col gap-4">
            <p>Custom software can cost anywhere from $15,000 to $150,000+, depending on complexity, integrations, and business requirements.</p>
            <p>This guide breaks down real costs, examples, and what actually affects pricing.</p>
          </div>
        }
      />

      <Section tone="white" kicker="Examples" title="Real Project Cost Examples">
        <div className="grid gap-4 md:grid-cols-3">
          {examples.map((item, i) => (
            <Reveal key={item.title} from="up" delay={i * 0.08}>
              <div className="rd-card rd-card-light flex h-full flex-col gap-3 p-6">
                <h3 className="rd-h3">{item.title}</h3>
                <p className="text-[26px] font-medium tracking-[-0.02em]" style={{ color: 'var(--rd-accent)' }}>
                  {item.range}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section tone="paper" kicker="Cost drivers" title="What Affects Cost">
        <CheckList items={['number of integrations', 'automation complexity', 'UI/UX requirements', 'system architecture', 'data processing needs']} />
      </Section>

      <Section tone="white" kicker="Honest advice" title="When You Should NOT Build Custom Software">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
          <ul className="flex flex-col border-t" style={{ borderColor: 'var(--rd-line)' }}>
            {['if SaaS already solves your problem', 'if your processes are not defined', "if you don't have operational complexity"].map((item) => (
              <li key={item} className="flex items-start gap-4 border-b py-4 text-[16px]" style={{ borderColor: 'var(--rd-line)', color: 'var(--rd-text)' }}>
                <Minus className="mt-0.5 h-4 w-4 flex-none" style={{ color: 'var(--rd-text-3)' }} />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <p className="border-l-2 pl-6 text-[22px] font-medium leading-snug tracking-[-0.015em]" style={{ borderColor: 'var(--rd-accent)', color: 'var(--rd-text)' }}>
            Custom software is not for early-stage simplicity.
          </p>
        </div>
      </Section>

      <Section tone="paper" kicker="Estimate" title="Estimate Your Project">
        <div className="grid gap-4 md:grid-cols-2">
          <Reveal from="left">
            <div className="rd-card rd-card-light flex h-full flex-col items-start gap-5 p-6 md:p-8">
              <p className="rd-lead" style={{ color: 'var(--rd-text-2)' }}>Use our calculator to get a personalized estimate:</p>
              <Link href="/tools/software-cost-calculator" className="rd-btn rd-btn-primary mt-auto">
                Open Software Cost Calculator
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>
          <Reveal from="right">
            <div className="rd-card rd-card-light flex h-full flex-col items-start gap-5 p-6 md:p-8">
              <p className="rd-lead" style={{ color: 'var(--rd-text-2)' }}>Or schedule a free assessment to discuss your needs:</p>
              <Link href="/tools/ai-readiness-assessment" className="rd-btn rd-btn-outline mt-auto">
                Start Free Assessment
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>
        </div>
      </Section>

      <Section tone="white" kicker="Related" title="Explore Our Services & Solutions">
        <FeatureGrid items={related} />
      </Section>

      <CtaBand
        title="Ready to Start Your Project?"
        text="Let's discuss your software needs and create a customized proposal."
        action={<CtaLink href="/contact">Schedule Project Discussion</CtaLink>}
      />
    </main>
  )
}
