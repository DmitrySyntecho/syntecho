import type { Metadata } from 'next'
import { HeroWithAnimation } from '@/components/hero-with-animation'
import { RelatedServices, type RelatedItem } from '@/components/related-services'
import { AreasWeServe } from '@/components/areas-we-serve'

export const metadata: Metadata = {
  alternates: {
    canonical: '/netsuite-development',
  },
  title: 'NetSuite Development Services | Syntecho',
  description: 'Syntecho provides expert NetSuite development, customization, integration, and implementation services for growing businesses.',
  keywords: 'NetSuite developer, NetSuite development, NetSuite API development, NetSuite customization, ERP implementation',
  openGraph: {
    title: 'NetSuite Development Services | Syntecho',
    description: 'Syntecho provides expert NetSuite development, customization, integration, and implementation services for growing businesses.',
    type: 'website',
  },
}

const relatedServices: RelatedItem[] = [
  { title: 'ERP Software Development', description: 'Syntecho provides expert NetSuite development, customization, integration, and implementation services for growing businesses.', href: '/erp-software-development/' },
  { title: 'Odoo Development', description: 'Syntecho provides expert NetSuite development, customization, integration, and implementation services for growing businesses.', href: '/odoo-development/' },
  { title: 'Custom Software Development', description: 'Syntecho provides expert NetSuite development, customization, integration, and implementation services for growing businesses.', href: '/custom-software-development/' },
]

export default function NetsuiteDeveloperPage() {
  return (
    <main>
      <HeroWithAnimation
        title="NetSuite Developer Services for Custom ERP Integrations"
        description="Syntecho provides expert NetSuite development and customization services to maximize your ERP investment and streamline business operations."
        bullets={['NetSuite SuiteScript customization and SuiteFlow automation', 'Custom NetSuite modules, dashboards, and saved searches', 'Integration with Shopify, Salesforce, and third-party tools', 'NetSuite data migration and system health optimization']}
        primaryCTA={{ text: 'Get a Free Consultation', href: '/contact' }}
        secondaryCTA={{ text: 'Learn More', href: '#services' }}
        animationType="code"
      />
      <RelatedServices items={relatedServices} />
      <AreasWeServe />
    </main>
  )
}
