import type { Metadata } from 'next'
import { PageHero } from '@/components/redesign/kit/page-hero'
import { Section, FeatureGrid, CtaBand, CtaLink } from '@/components/redesign/kit/blocks'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  openGraph: {
    title: 'Insurance Software Development | Custom Insurance Solutions | Syntecho',
    description: 'Custom software for insurance companies. Policy management, claims processing, customer portals, underwriting workflows, and reporting systems.',
    url: '/industries/insurance',
    siteName: 'Syntecho',
    type: 'website',
    images: ogImage('Insurance Software Development | Custom Insurance Solutions | Syntecho', '/industries/insurance'),
  },
  alternates: {
    canonical: '/industries/insurance',
  },
  title: 'Insurance Software Development | Custom Insurance Solutions | Syntecho',
  description: 'Custom software for insurance companies. Policy management, claims processing, customer portals, underwriting workflows, and reporting systems.',
  keywords: 'insurance software, claims management, policy management, underwriting software, insurance portal, insurance automation',
}

export default function InsurancePage() {
  return (
    <main>
      <PageHero
        kicker="Industry Solution"
        title="Insurance Software Development"
        description="Custom insurance software for policy management, claims processing, customer portals, underwriting, and compliance. Built for your specific workflows."
        cta={{ label: 'Discuss Your Solution', href: '/qualify' }}
      />

      <Section tone="white" kicker="Features" title="Core Features for Insurance Software">
        <FeatureGrid
          cols={2}
          items={[
            { title: "Policy Management", description: "Policy issuance, renewal tracking, and coverage management." },
            { title: "Claims Processing", description: "Automated claims intake, validation, routing, and settlement." },
            { title: "Underwriting Workflows", description: "Risk assessment, quote generation, and approval workflows." },
            { title: "Customer Portal", description: "Policy access, claims filing, document management, and communication." },
          ]}
        />
      </Section>

      <CtaBand
        title="Ready to modernize your insurance operations?"
        text="Let's build a custom solution for your specific insurance needs."
        action={<CtaLink href="/contact">Start a Conversation</CtaLink>}
      />
    </main>
  )
}
