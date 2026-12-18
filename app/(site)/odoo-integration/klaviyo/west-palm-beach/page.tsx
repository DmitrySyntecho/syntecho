import type { Metadata } from 'next'
import { PageHero } from '@/components/redesign/kit/page-hero'
import { Split, Section, CheckList } from '@/components/redesign/kit/blocks'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/odoo-integration/klaviyo/west-palm-beach',
  },
  title: 'Odoo Klaviyo Integration in West Palm Beach | Syntecho',
  description: 'Seamlessly connect Odoo with Klaviyo. Syntecho provides custom Odoo Klaviyo integration services to automate your workflows an Serving West Palm Beach, Florida.',
  keywords: 'odoo klaviyo integration in west palm beach, odoo klaviyo integration in west palm beach west palm beach, software development west palm beach',
  openGraph: {
    images: ogImage('Odoo Klaviyo Integration in West Palm Beach | Syntecho', '/odoo-integration/klaviyo/west-palm-beach'),
    title: 'Odoo Klaviyo Integration in West Palm Beach | Syntecho',
    description: 'Seamlessly connect Odoo with Klaviyo. Syntecho provides custom Odoo Klaviyo integration services to automate your workflows an Serving West Palm Beach, Florida.',
    type: 'website',
    url: 'https://www.syntecho.com/odoo-integration/klaviyo/west-palm-beach',
  },
}

export default function OdooIntegrationKlaviyoWestPalmBeachPage() {
  return (
    <main>
      <PageHero
        title={<>Odoo Klaviyo Integration Services for Automated Workflows in West Palm Beach</>}
        description={<>Syntecho connects Odoo with Klaviyo for businesses in West Palm Beach, Florida. Our integration specialists eliminate manual data entry, sync records in real time, and automate your most repetitive workflows.</>}
        cta={{ label: "Get a Free Consultation", href: '/contact' }}
        secondary={{ label: "View Odoo Klaviyo Integration", href: '/odoo-integration/klaviyo' }}
        scene="integrations"
      />

      <Split tone="white" title={<>Odoo + Klaviyo Integration in West Palm Beach</>} scene="odoo">
        <p>Whether you need to sync customers, orders, invoices, or inventory between Odoo and Klaviyo, Syntecho builds reliable, real-time integrations that keep your systems aligned. We work with businesses across West Palm Beach and South Florida to deliver integrations that actually work — no more spreadsheet exports or copy-paste between systems.</p>
      </Split>

      <Section tone="paper" title={<>What We Integrate</>}>
        <CheckList
          items={[
            <>Customer and contact records bidirectional sync</>,
            <>Order and invoice synchronization</>,
            <>Product catalog and inventory updates</>,
            <>Real-time webhook and API event handling</>,
            <>Custom field mappings and data transformation</>,
          ]}
        />
      </Section>
    </main>
  )
}
