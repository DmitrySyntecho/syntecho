import Link from 'next/link'
import type { Metadata } from 'next'
import { PageHero } from '@/components/redesign/kit/page-hero'
import { Section, FeatureGrid, Steps, CtaBand, CtaLink } from '@/components/redesign/kit/blocks'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  openGraph: {
    title: 'What Is AI Automation? | Syntecho',
    description: 'Understand AI automation: how it works, where it creates business value, and how to implement it in your operations without replacing existing systems.',
    url: '/resources/what-is-ai-automation',
    siteName: 'Syntecho',
    type: 'website',
    images: ogImage('What Is AI Automation? | Syntecho', '/resources/what-is-ai-automation'),
  },
  alternates: {
    canonical: '/resources/what-is-ai-automation',
  },
  title: 'What Is AI Automation? | Syntecho',
  description: 'Understand AI automation: how it works, where it creates business value, and how to implement it in your operations without replacing existing systems.',
  keywords: 'ai automation, what is ai automation, business process automation, ai workflow automation, ai automation definition, business automation',
}

const darkLink = 'text-white underline decoration-[color:var(--rd-accent-soft)] underline-offset-4 transition-colors hover:text-[color:var(--rd-accent-soft)]'

const howItWorks = [
  { title: 'Pattern Recognition', description: 'AI learns patterns from historical data and current workflows to understand what decisions to make.' },
  { title: 'Event-Triggered Actions', description: 'When a business event occurs (new lead, invoice received, form submitted), the AI processes it intelligently.' },
  { title: 'Multi-Step Workflows', description: 'AI coordinates across systems, making decisions, updating records, and triggering follow-up actions.' },
  { title: 'Continuous Optimization', description: 'The system learns over time, improving accuracy and decision-making as it processes more data.' },
]

const useCases = [
  { title: 'Lead Qualification', description: 'Automatically score, qualify, and route leads based on fit criteria.' },
  { title: 'Document Processing', description: 'Extract data from documents, validate information, and route for approval.' },
  { title: 'Customer Support', description: 'Answer common questions, route complex issues, and provide 24/7 support.' },
  { title: 'Data Entry Automation', description: 'Extract data from emails, forms, or documents and populate systems automatically.' },
  { title: 'Invoice Processing', description: 'Receive invoices, extract line items, validate against POs, and route for payment.' },
  { title: 'Reporting Automation', description: 'Collect data, generate reports, and distribute insights automatically on schedule.' },
]

const related = [
  { title: 'AI Automation Services', href: '/services/ai-automation-services', description: 'Design and implement AI-driven automation systems that reduce manual work at scale.' },
  { title: 'API Integration Services', href: '/services/api-integration-services', description: 'Connect your systems so AI automation can flow intelligently across all platforms.' },
  { title: 'Custom Software Development', href: '/services/custom-software-development-services', description: 'Build AI-native custom platforms engineered around your specific workflows.' },
  { title: 'Sales Automation System', href: '/solutions/sales-automation-system', description: 'AI-powered pipeline management, lead scoring, and deal acceleration system.' },
  { title: 'Operations Management System', href: '/solutions/operations-management-system', description: 'Automate order fulfillment, scheduling, and end-to-end operational workflows.' },
  { title: 'AI Automation Cost Guide', href: '/resources/ai-automation-cost', description: 'Understand what AI automation implementation costs and what affects pricing.' },
]

export default function WhatIsAIAutomation() {
  return (
    <main>
      <PageHero
        kicker="Resources"
        title="What is AI Automation?"
        description={
          <>
            AI automation combines artificial intelligence with workflow automation to reduce manual work, improve consistency, and handle complex tasks at scale. Unlike generic RPA, AI learns patterns and makes decisions — enabling businesses to build{' '}
            <Link href="/solutions/sales-automation-system" className={darkLink}>sales automation systems</Link> and{' '}
            <Link href="/solutions/operations-management-system" className={darkLink}>operations management platforms</Link> that run themselves.
          </>
        }
        cta={{ label: 'Explore AI Automation Services', href: '/services/ai-automation-services' }}
        secondary={{ label: 'Take AI Readiness Assessment', href: '/tools/ai-readiness-assessment' }}
      />

      <Section tone="white" kicker="How it works" title="How AI Automation Works">
        <Steps items={howItWorks} dark={false} />
      </Section>

      <Section tone="paper" kicker="Use cases" title="Common AI Automation Use Cases">
        <FeatureGrid items={useCases} />
      </Section>

      <Section tone="white" kicker="Related" title="Explore AI Automation Services & Solutions">
        <FeatureGrid items={related} />
      </Section>

      <CtaBand
        title="Ready to Implement AI Automation?"
        text={
          <>
            Let&apos;s identify where AI automation can create the most value in your operations. Use our{' '}
            <Link href="/tools/ai-readiness-assessment" className={darkLink}>AI Readiness Assessment</Link> or schedule a discovery call.
          </>
        }
        action={<CtaLink href="/contact">Schedule Discovery Call</CtaLink>}
      />
    </main>
  )
}
