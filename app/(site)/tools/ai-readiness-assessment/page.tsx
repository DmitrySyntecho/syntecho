import type { Metadata } from 'next'
import Link from 'next/link'
import { PageHero } from '@/components/redesign/kit/page-hero'
import { Section, FeatureGrid, Split, CheckList, CtaBand, CtaLink } from '@/components/redesign/kit/blocks'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  openGraph: {
    title: 'AI Readiness Assessment | Syntecho',
    description: 'Free assessment tool to evaluate your business readiness for AI automation and identify opportunities to reduce manual work.',
    url: '/tools/ai-readiness-assessment',
    siteName: 'Syntecho',
    type: 'website',
    images: ogImage('AI Readiness Assessment | Syntecho', '/tools/ai-readiness-assessment'),
  },
  alternates: {
    canonical: '/tools/ai-readiness-assessment',
  },
  title: 'AI Readiness Assessment | Syntecho',
  description: 'Free assessment tool to evaluate your business readiness for AI automation and identify opportunities to reduce manual work.',
}

export default function AIReadinessAssessment() {
  return (
    <main>
      {/* Hero Section */}
      <PageHero
        title="AI Readiness Assessment"
        description={
          <>
            Evaluate your business readiness for <Link href="/services/ai-automation-services" className="underline underline-offset-4" style={{ color: 'var(--rd-accent-soft)' }}>AI automation</Link> and identify opportunities to reduce manual work, improve efficiency, and scale operations using <Link href="/services/custom-software-development-services" className="underline underline-offset-4" style={{ color: 'var(--rd-accent-soft)' }}>custom software</Link> systems.
          </>
        }
        cta={{ label: 'Start Your Assessment', href: '/contact' }}
        secondary={{ label: 'Learn About AI Services', href: '/services/ai-automation-services' }}
        scene="assessment"
      />

      {/* What We Assess */}
      <Section tone="white" title="What We Evaluate">
        <FeatureGrid
          cols={2}
          items={[
            { title: 'Current Processes', description: 'Analysis of your existing workflows, manual tasks, and bottlenecks that could benefit from automation.' },
            { title: 'Technology Readiness', description: 'Assessment of your current tech stack, data quality, and systems integration readiness for AI implementation.' },
            { title: 'Opportunity Identification', description: 'Prioritized opportunities for AI automation that deliver highest ROI and operational impact for your business.' },
            { title: 'Implementation Roadmap', description: 'Customized roadmap showing phased implementation approach, timeline, and resource requirements for your AI projects.' },
          ]}
        />
      </Section>

      {/* Benefits */}
      <Split tone="paper" title="Expected Outcomes" scene="ai-consulting">
        <CheckList
          cols={1}
          items={[
            'Clear understanding of which manual processes can be automated with AI',
            'Prioritized list of high-ROI automation opportunities',
            'Realistic assessment of implementation timeline and resource needs',
            'Estimated cost savings and efficiency gains from implementation',
            'Customized roadmap for phased AI automation implementation',
          ]}
        />
      </Split>

      {/* Related Services & Resources */}
      <Section tone="white" title="Explore AI Automation Services & Solutions">
        <FeatureGrid
          items={[
            { title: 'AI Automation Services', href: '/services/ai-automation-services', description: 'Design and implement practical AI automation systems that reduce manual work and improve operations.' },
            { title: 'Custom Software Development', href: '/services/custom-software-development-services', description: 'Build AI-native custom platforms engineered around your specific workflows and business model.' },
            { title: 'API Integration Services', href: '/services/api-integration-services', description: 'Connect your systems so AI automation can flow intelligently across all platforms.' },
            { title: 'Sales Automation System', href: '/solutions/sales-automation-system', description: 'AI-powered pipeline management, lead scoring, and deal acceleration platform.' },
            { title: 'AI Automation Cost Guide', href: '/resources/ai-automation-cost', description: 'Understand what AI automation costs and what factors drive implementation pricing.' },
            { title: 'What is AI Automation?', href: '/resources/what-is-ai-automation', description: 'Learn how AI automation differs from traditional RPA and what it can do for your business.' },
          ]}
        />
      </Section>

      {/* CTA */}
      <CtaBand
        title="Ready to Assess Your AI Readiness?"
        text="Get a comprehensive evaluation of your automation potential and a customized roadmap for AI implementation."
        action={<CtaLink href="/contact">Start Your Free Assessment</CtaLink>}
      />
    </main>
  )
}
