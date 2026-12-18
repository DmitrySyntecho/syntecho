import type { Metadata } from 'next'
import { PageHero } from '@/components/redesign/kit/page-hero'
import { Section, CheckList } from '@/components/redesign/kit/blocks'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  openGraph: {
    title: 'ERP System Implementation | Syntecho',
    description: 'Enterprise resource planning system implementation and integration for large organizations.',
    url: '/solutions/erp-system-implementation',
    siteName: 'Syntecho',
    type: 'website',
    images: ogImage('ERP System Implementation | Syntecho', '/solutions/erp-system-implementation'),
  },
  alternates: {
    canonical: '/solutions/erp-system-implementation',
  },
  title: 'ERP System Implementation | Syntecho',
  description: 'Enterprise resource planning system implementation and integration for large organizations.',
}

export default function ERPSystemImplementation() {
  return (
    <main>
      <PageHero
        title="ERP System Implementation"
        description="Enterprise resource planning implementation and integration for large organizations."
        cta={{ label: "Get Started", href: '/tools/ai-readiness-assessment' }}
        secondary={{ label: "Contact Sales", href: '/contact' }}
        scene="erp-implementation"
      />

      <Section tone="white" title="What We Build">
        <CheckList
          items={[
            "Odoo ERP implementation",
            "NetSuite customization",
            "SAP integration",
            "System migration",
            "Post-implementation support",
          ]}
        />
      </Section>

      <Section tone="paper" title="Expected Outcomes">
        <CheckList
          items={[
            "Unified business operations",
            "Real-time visibility",
            "Process standardization",
            "Scalable infrastructure",
          ]}
        />
      </Section>
    </main>
  )
}
