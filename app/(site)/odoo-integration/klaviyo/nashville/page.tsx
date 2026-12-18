import type { Metadata } from 'next'
import { PageHero } from '@/components/redesign/kit/page-hero'
import { Split, Section, CheckList } from '@/components/redesign/kit/blocks'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/odoo-integration/klaviyo/nashville',
  },
  title: 'Odoo Klaviyo Integration in Nashville | Syntecho',
  description: 'Seamlessly connect Odoo with Klaviyo. Syntecho provides custom Odoo Klaviyo integration services to automate your workflows and sy Serving Nashville, Tennessee.',
  keywords: 'odoo klaviyo integration in nashville, odoo klaviyo integration in nashville nashville, software development nashville',
  openGraph: {
    images: ogImage('Odoo Klaviyo Integration in Nashville | Syntecho', '/odoo-integration/klaviyo/nashville'),
    title: 'Odoo Klaviyo Integration in Nashville | Syntecho',
    description: 'Seamlessly connect Odoo with Klaviyo. Syntecho provides custom Odoo Klaviyo integration services to automate your workflows and sy Serving Nashville, Tennessee.',
    type: 'website',
    url: 'https://www.syntecho.com/odoo-integration/klaviyo/nashville',
  },
}

export default function OdooIntegrationKlaviyoNashvillePage() {
  return (
    <main>
      <PageHero
        title={<>Odoo Klaviyo Integration Services for Automated Workflows in Nashville</>}
        description={<>Syntecho connects Odoo with Klaviyo for businesses in Nashville, Tennessee. Our integration specialists eliminate manual data entry, sync records in real time, and automate your most repetitive workflows.</>}
        cta={{ label: "Get a Free Consultation", href: '/contact' }}
        secondary={{ label: "View Odoo Klaviyo Integration", href: '/odoo-integration/klaviyo' }}
        scene="integrations"
      />

      <Split tone="white" title={<>Odoo + Klaviyo Integration in Nashville</>} scene="odoo">
        <p>Whether you need to sync customers, orders, invoices, or inventory between Odoo and Klaviyo, Syntecho builds reliable, real-time integrations that keep your systems aligned. We work with businesses across Nashville and Middle Tennessee to deliver integrations that actually work — no more spreadsheet exports or copy-paste between systems.</p>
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
