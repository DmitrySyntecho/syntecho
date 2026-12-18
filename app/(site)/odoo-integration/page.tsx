import type { Metadata } from 'next'
import { HeroWithAnimation } from '@/components/hero-with-animation'
import { RelatedServices, type RelatedItem } from '@/components/related-services'
import { AreasWeServe } from '@/components/areas-we-serve'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/odoo-integration',
  },
  title: 'Odoo Integration Services in USA | Syntecho',
  description: 'Syntecho specializes in Odoo integration services in the USA, connecting your business systems for streamlined workflows and unified data management.',
  keywords: 'Odoo integration, Odoo ERP integration, Odoo Shopify integration, Odoo API integration',
  openGraph: {
    images: ogImage('Odoo Integration Services in USA | Syntecho', '/odoo-integration'),
    title: 'Odoo Integration Services in USA | Syntecho',
    description: 'Syntecho specializes in Odoo integration services in the USA, connecting your business systems for streamlined workflows and unified data management.',
    type: 'website',
  },
}

const relatedServices: RelatedItem[] = [
  { title: 'Odoo Development', description: 'Build custom Odoo modules, automate business workflows, and extend Odoo functionality to match your unique operational requirements.', href: '/odoo-development/' },
  { title: 'API Integration Services', description: 'Connect your business applications through secure, reliable API integrations that enable real-time data exchange across platforms.', href: '/services/api-integration-services/' },
  { title: 'Custom Software Development', description: 'Get tailor-made software solutions designed around your specific business processes, built to scale as your organization grows.', href: '/' },
]

const areasWeServeLocations = [
  { name: 'Chicago', href: '/odoo-integration/chicago' },
  { name: 'Cleveland', href: '/odoo-integration/cleveland' },
  { name: 'Dallas', href: '/odoo-integration/dallas' },
  { name: 'Houston', href: '/odoo-integration/houston' },
  { name: 'New York', href: '/odoo-integration/new-york' },
  { name: 'Nashville', href: '/odoo-integration/nashville' },
  { name: 'Orlando', href: '/odoo-integration/orlando' },
  { name: 'Raleigh', href: '/odoo-integration/raleigh' },
  { name: 'Tampa', href: '/odoo-integration/tampa' },
  { name: 'West Palm Beach', href: '/odoo-integration/west-palm-beach' },
]

export default function OdooIntegrationPage() {
  return (
    <main>
      <HeroWithAnimation
        title="Odoo Integration Services in United States for Connected Workflows"
        description="Syntecho connects Odoo with your existing business systems to create seamless workflows, eliminate data silos, and automate operations."
        bullets={['Odoo integration with CRM, billing, and third-party APIs', 'Custom module development for unique workflow requirements', 'Data migration from legacy systems with zero data loss', 'Ongoing Odoo support, upgrades, and performance tuning']}
        primaryCTA={{ text: 'Get a Free Consultation', href: '/contact' }}
        secondaryCTA={{ text: 'Learn More', href: '#services' }}
        animationType="code"
      />
      <RelatedServices items={relatedServices} />
      <AreasWeServe
        locations={areasWeServeLocations}
        subtitle="Explore our Odoo integration coverage across key U.S. markets"
      />
    </main>
  )
}
