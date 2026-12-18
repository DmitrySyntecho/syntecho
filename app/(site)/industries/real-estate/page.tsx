import type { Metadata } from 'next'
import { PageHero } from '@/components/redesign/kit/page-hero'
import { Section, FeatureGrid, CtaBand, CtaLink } from '@/components/redesign/kit/blocks'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  openGraph: {
    title: 'Real Estate Software Development | Property Management Solutions | Syntecho',
    description: 'Custom software for real estate companies. Property management, tenant portals, lease tracking, maintenance coordination, and financial reporting.',
    url: '/industries/real-estate',
    siteName: 'Syntecho',
    type: 'website',
    images: ogImage('Real Estate Software Development | Property Management Solutions | Syntecho', '/industries/real-estate'),
  },
  alternates: {
    canonical: '/industries/real-estate',
  },
  title: 'Real Estate Software Development | Property Management Solutions | Syntecho',
  description: 'Custom software for real estate companies. Property management, tenant portals, lease tracking, maintenance coordination, and financial reporting.',
  keywords: 'real estate software, property management software, real estate portal, tenant management, lease software, property tracking',
}

export default function RealEstatePage() {
  return (
    <main>
      <PageHero
        kicker="Industry Solution"
        title="Real Estate Management Software"
        description="Custom property management software for real estate companies. Tenant portals, lease tracking, maintenance coordination, and unified financial reporting."
        cta={{ label: 'Discuss Your Solution', href: '/qualify' }}
      />

      <Section tone="white" kicker="Features" title="Core Features for Real Estate Software">
        <FeatureGrid
          cols={2}
          items={[
            { title: "Property Management", description: "Multi-property portfolios with lease tracking and occupancy status." },
            { title: "Tenant Portal", description: "Online portal for payments, maintenance requests, and communication." },
            { title: "Maintenance Coordination", description: "Request tracking, vendor management, and maintenance scheduling." },
            { title: "Financial Reporting", description: "Rent tracking, expense management, and profit/loss analysis." },
          ]}
        />
      </Section>

      <CtaBand
        title="Ready to transform your property management?"
        text="Let's build a custom solution for your real estate operations."
        action={<CtaLink href="/contact">Start a Conversation</CtaLink>}
      />
    </main>
  )
}
