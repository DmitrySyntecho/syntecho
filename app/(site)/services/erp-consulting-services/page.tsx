import type { Metadata } from 'next'
import { HeroWithAnimation } from '@/components/hero-with-animation'
import { Section, FeatureGrid, CtaBand, CtaLink } from '@/components/redesign/kit/blocks'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/services/erp-consulting-services',
  },
  title: 'ERP Consulting Services | Syntecho',
  description: 'ERP consulting for Odoo, NetSuite, SAP and custom ERP systems — helping businesses select, implement, integrate, and optimize their ERP platform.',
  keywords: 'erp consulting, erp consulting services, erp implementation consulting, enterprise resource planning consulting, odoo consulting, netsuite consulting',
  openGraph: {
    images: ogImage('ERP Consulting Services for Enterprise Systems | Syntecho', '/services/erp-consulting-services'),
    title: 'ERP Consulting Services for Enterprise Systems | Syntecho',
    description: 'Strategic ERP consulting for system selection, implementation, integration, and optimization.',
    type: 'website',
  },
}

export default function ERPConsulting() {
  return (
    <>
      <HeroWithAnimation
        title="ERP Consulting Services for Odoo, NetSuite, SAP & Custom Platforms"
        description="Strategic ERP consulting for system selection, implementation, integration, and optimization. We help businesses get more from their ERP platform and build systems that scale."
        bullets={[
          'ERP platform selection and implementation roadmap planning',
          'Odoo, NetSuite, SAP, and custom ERP implementation',
          'Integration with CRM, billing, and third-party business tools',
          'Ongoing optimization, upgrades, and post-launch support',
        ]}
        primaryCTA={{ text: 'Start Your ERP Project', href: '/contact' }}
        animationType="erp"
      />
      <main>
        <Section tone="white" title="Our ERP Consulting Services">
          <FeatureGrid
            cols={2}
            items={[
              { title: 'ERP Selection & Strategy', description: 'Evaluate platforms and design implementation roadmaps aligned with business goals' },
              { title: 'System Implementation', description: 'End-to-end ERP deployment with data migration, configuration, and team training' },
              { title: 'Integration & Customization', description: 'Connect ERP to other business systems and build custom modules for unique workflows' },
              { title: 'Optimization & Support', description: 'Ongoing system optimization, performance tuning, and post-implementation support' },
            ]}
          />
        </Section>

        <CtaBand
          title="Ready to Transform Your Business Systems?"
          text="Get expert guidance on ERP selection, implementation, and optimization."
          action={<CtaLink href="/contact">Schedule Consultation</CtaLink>}
        />
      </main>
    </>
  )
}
