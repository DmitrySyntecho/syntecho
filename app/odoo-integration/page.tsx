import type { Metadata } from 'next'
import { HeroWithAnimation } from '@/components/hero-with-animation'
import { RelatedServices, type RelatedItem } from '@/components/related-services'
import { AreasWeServe } from '@/components/areas-we-serve'

export const metadata: Metadata = {
  alternates: {
    canonical: '/odoo-integration',
  },
  title: 'Odoo Integration Services | Syntecho',
  description: 'Syntecho provides expert Odoo integration services including Odoo ERP integration, Odoo Shopify integration, and custom Odoo integration solutions in the USA.',
  keywords: 'Odoo integration, Odoo ERP integration, Odoo Shopify integration, Odoo API integration',
  openGraph: {
    title: 'Odoo Integration Services | Odoo ERP Integration | Syntecho',
    description: 'Syntecho provides expert Odoo integration services including Odoo ERP integration, Odoo Shopify integration, and custom Odoo integration solutions in the USA.',
    type: 'website',
  },
}

const relatedServices: RelatedItem[] = [
  { title: 'Odoo Development', description: 'Syntecho provides expert Odoo integration services including Odoo ERP integration, Odoo Shopify integration, and custom Odoo integration solutions in the USA.', href: '/odoo-development/' },
  { title: 'API Integration Services', description: 'Syntecho provides expert Odoo integration services including Odoo ERP integration, Odoo Shopify integration, and custom Odoo integration solutions in the USA.', href: '/services/api-integration-services/' },
  { title: 'Custom Software Development', description: 'Syntecho provides expert Odoo integration services including Odoo ERP integration, Odoo Shopify integration, and custom Odoo integration solutions in the USA.', href: '/custom-software-development/' },
]

export default function OdooIntegrationPage() {
  return (
    <main>
      <HeroWithAnimation
        title="Odoo Integration Services for Connected Workflows"
        description="Syntecho connects Odoo with your existing business systems to create seamless workflows, eliminate data silos, and automate operations."
        bullets={['Odoo integration with CRM, billing, and third-party APIs', 'Custom module development for unique workflow requirements', 'Data migration from legacy systems with zero data loss', 'Ongoing Odoo support, upgrades, and performance tuning']}
        primaryCTA={{ text: 'Get a Free Consultation', href: '/contact' }}
        secondaryCTA={{ text: 'Learn More', href: '#services' }}
        animationType="code"
      />
      <RelatedServices items={relatedServices} />
      <AreasWeServe />
    </main>
  )
}
