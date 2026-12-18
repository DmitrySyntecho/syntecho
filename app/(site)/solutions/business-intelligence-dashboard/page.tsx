import type { Metadata } from 'next'
import { PageHero } from '@/components/redesign/kit/page-hero'
import { Section, CheckList } from '@/components/redesign/kit/blocks'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  openGraph: {
    title: 'Business Intelligence Dashboard | Syntecho',
    description: 'Custom financial reporting and business intelligence dashboards for data visualization and analytics.',
    url: '/solutions/business-intelligence-dashboard',
    siteName: 'Syntecho',
    type: 'website',
    images: ogImage('Business Intelligence Dashboard | Syntecho', '/solutions/business-intelligence-dashboard'),
  },
  alternates: {
    canonical: '/solutions/business-intelligence-dashboard',
  },
  title: 'Business Intelligence Dashboard | Syntecho',
  description: 'Custom financial reporting and business intelligence dashboards for data visualization and analytics.',
}

export default function BusinessIntelligenceDashboard() {
  return (
    <main>
      <PageHero
        title="Business Intelligence Dashboard"
        description="Financial reporting and data visualization for business insights."
        cta={{ label: "Get Started", href: '/tools/ai-readiness-assessment' }}
        secondary={{ label: "Contact Sales", href: '/contact' }}
        scene="bi"
      />

      <Section tone="white" title="What We Build">
        <CheckList
          items={[
            "Financial reporting dashboards",
            "Real-time KPI monitoring",
            "Data visualization and analytics",
            "Executive reporting systems",
            "Accounting automation",
          ]}
        />
      </Section>

      <Section tone="paper" title="Expected Outcomes">
        <CheckList
          items={[
            "Faster period close",
            "Better financial visibility",
            "Improved decision making",
            "Reduced reporting time",
          ]}
        />
      </Section>
    </main>
  )
}
