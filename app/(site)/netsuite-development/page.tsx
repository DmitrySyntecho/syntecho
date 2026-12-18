import type { Metadata } from 'next'
import { HeroWithAnimation } from '@/components/hero-with-animation'
import { RelatedServices, type RelatedItem } from '@/components/related-services'
import { AreasWeServe } from '@/components/areas-we-serve'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/netsuite-development',
  },
  title: 'NetSuite Development Services in USA | Syntecho',
  description: "Unlock the full potential of NetSuite with Syntecho's services in the USA. We configure and optimize your NetSuite ERP for peak business performance.",
  keywords: 'NetSuite developer, NetSuite development, NetSuite API development, NetSuite customization, ERP implementation',
  openGraph: {
    images: ogImage('NetSuite Development Services in USA | Syntecho', '/netsuite-development'),
    title: 'NetSuite Development Services in USA | Syntecho',
    description: "Unlock the full potential of NetSuite with Syntecho's services in the USA. We configure and optimize your NetSuite ERP for peak business performance.",
    type: 'website',
  },
}

const relatedServices: RelatedItem[] = [
  { title: 'ERP Software Development', description: 'End-to-end ERP system implementation including Odoo, SAP, and custom-built platforms.', href: '/erp-software-development/' },
  { title: 'Odoo Development', description: 'Open-source ERP customization and module development for businesses standardizing on Odoo.', href: '/odoo-development/' },
  { title: 'Custom Software Development', description: 'Bespoke business software built around your exact workflows and integration requirements.', href: '/' },
]

const areasWeServeLocations = [
  { name: 'Chicago', href: '/netsuite-development/chicago' },
  { name: 'Cleveland', href: '/netsuite-development/cleveland' },
  { name: 'Dallas', href: '/netsuite-development/dallas' },
  { name: 'Houston', href: '/netsuite-development/houston' },
  { name: 'New York', href: '/netsuite-development/new-york' },
  { name: 'Nashville', href: '/netsuite-development/nashville' },
  { name: 'Orlando', href: '/netsuite-development/orlando' },
  { name: 'Raleigh', href: '/netsuite-development/raleigh' },
  { name: 'Tampa', href: '/netsuite-development/tampa' },
  { name: 'West Palm Beach', href: '/netsuite-development/west-palm-beach' },
]

export default function NetsuiteDeveloperPage() {
  return (
    <main>
      <HeroWithAnimation
        title="NetSuite Developer Services Company in United States"
        description="Syntecho provides expert NetSuite development and customization services to maximize your ERP investment and streamline business operations."
        bullets={['NetSuite SuiteScript customization and SuiteFlow automation', 'Custom NetSuite modules, dashboards, and saved searches', 'Integration with Shopify, Salesforce, and third-party tools', 'NetSuite data migration and system health optimization']}
        primaryCTA={{ text: 'Get a Free Consultation', href: '/contact' }}
        secondaryCTA={{ text: 'Learn More', href: '#services' }}
        animationType="code"
      />
      <RelatedServices items={relatedServices} />
      <AreasWeServe
        locations={areasWeServeLocations}
        subtitle="Explore our NetSuite development coverage across key U.S. markets"
      />
    </main>
  )
}
