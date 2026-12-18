import type { Metadata } from 'next'
import { PageHero } from '@/components/redesign/kit/page-hero'
import { Section, CheckList } from '@/components/redesign/kit/blocks'

export const metadata: Metadata = {
  alternates: {
    canonical: '/solutions/client-portal-system',
  },
  title: 'Client Portal System | Syntecho',
  description: 'Custom client portal systems for customer dashboards, self-service, and engagement.',
}

export default function ClientPortalSystem() {
  return (
    <main>
      <PageHero
        title="Client Portal System"
        description="Customer-facing portals for self-service, visibility, and engagement."
        cta={{ label: "Get Started", href: '/tools/ai-readiness-assessment' }}
        secondary={{ label: "Contact Sales", href: '/contact' }}
        scene="portal"
      />

      <Section tone="white" title="What We Build">
        <CheckList
          items={[
            "Client dashboards",
            "Self-service request systems",
            "Project tracking portals",
            "Document management",
            "Custom branded experiences",
          ]}
        />
      </Section>

      <Section tone="paper" title="Expected Outcomes">
        <CheckList
          items={[
            "Reduced support tickets",
            "Improved client satisfaction",
            "Better visibility",
            "Stronger client relationships",
          ]}
        />
      </Section>
    </main>
  )
}
