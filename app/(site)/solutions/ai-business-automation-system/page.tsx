import type { Metadata } from 'next'
import { PageHero } from '@/components/redesign/kit/page-hero'
import { Section, CheckList } from '@/components/redesign/kit/blocks'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  openGraph: {
    title: 'AI Business Automation System | Syntecho',
    description: 'AI-powered workflow automation systems for intelligent business process automation.',
    url: '/solutions/ai-business-automation-system',
    siteName: 'Syntecho',
    type: 'website',
    images: ogImage('AI Business Automation System | Syntecho', '/solutions/ai-business-automation-system'),
  },
  alternates: {
    canonical: '/solutions/ai-business-automation-system',
  },
  title: 'AI Business Automation System | Syntecho',
  description: 'AI-powered workflow automation systems for intelligent business process automation.',
}

export default function AIBusinessAutomationSystem() {
  return (
    <main>
      <PageHero
        title="AI Business Automation System"
        description="Intelligent workflow automation with AI agents and intelligent process automation."
        cta={{ label: "Get Started", href: '/tools/ai-readiness-assessment' }}
        secondary={{ label: "Contact Sales", href: '/contact' }}
        scene="ai-automation"
      />

      <Section tone="white" title="What We Build">
        <CheckList
          items={[
            "AI agents for workflow automation",
            "Intelligent document processing",
            "Repetitive task automation",
            "Data extraction and classification",
            "Robotic process automation (RPA)",
          ]}
        />
      </Section>

      <Section tone="paper" title="Expected Outcomes">
        <CheckList
          items={[
            "Reduced manual work",
            "Faster processing",
            "Higher accuracy",
            "Improved team productivity",
          ]}
        />
      </Section>
    </main>
  )
}
