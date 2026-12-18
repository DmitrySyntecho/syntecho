import type { Metadata } from 'next'
import { PageHero } from '@/components/redesign/kit/page-hero'
import { Split, Section, CheckList } from '@/components/redesign/kit/blocks'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/odoo-integration/microsoft-365/orlando',
  },
  title: 'Odoo Microsoft 365 Integration in Orlando | Syntecho',
  description: 'Seamlessly connect Odoo with Microsoft 365. Syntecho provides custom Odoo Microsoft 365 integration services to automate your workflow Serving Orlando, Florida.',
  keywords: 'odoo microsoft 365 integration in orlando, odoo microsoft 365 integration in orlando orlando, software development orlando',
  openGraph: {
    images: ogImage('Odoo Microsoft 365 Integration in Orlando | Syntecho', '/odoo-integration/microsoft-365/orlando'),
    title: 'Odoo Microsoft 365 Integration in Orlando | Syntecho',
    description: 'Seamlessly connect Odoo with Microsoft 365. Syntecho provides custom Odoo Microsoft 365 integration services to automate your workflow Serving Orlando, Florida.',
    type: 'website',
    url: 'https://www.syntecho.com/odoo-integration/microsoft-365/orlando',
  },
}

export default function OdooIntegrationMicrosoft365OrlandoPage() {
  return (
    <main>
      <PageHero
        title={<>Odoo Microsoft 365 Integration Services for Automated Workflows in Orlando</>}
        description={<>Syntecho connects Odoo with Microsoft 365 for businesses in Orlando, Florida. Our integration specialists eliminate manual data entry, sync records in real time, and automate your most repetitive workflows.</>}
        cta={{ label: "Get a Free Consultation", href: '/contact' }}
        secondary={{ label: "View Odoo Microsoft 365 Integration", href: '/odoo-integration/microsoft-365' }}
        scene="integrations"
      />

      <Split tone="white" title={<>Odoo + Microsoft 365 Integration in Orlando</>} scene="odoo">
        <p>Whether you need to sync customers, orders, invoices, or inventory between Odoo and Microsoft 365, Syntecho builds reliable, real-time integrations that keep your systems aligned. We work with businesses across Orlando and Central Florida to deliver integrations that actually work — no more spreadsheet exports or copy-paste between systems.</p>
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
