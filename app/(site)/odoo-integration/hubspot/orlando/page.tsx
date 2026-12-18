import type { Metadata } from 'next'
import { OdooIntegrationPage } from '@/components/odoo-integration/odoo-integration-page'
import { odooIntegrationHubspotCityPages } from '@/lib/odoo-integration-custom-2-document-content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/odoo-integration/hubspot/orlando',
  },
  title: 'Odoo HubSpot Integration in Orlando | Syntecho',
  description: 'Seamlessly connect Odoo with HubSpot. Syntecho provides custom Odoo HubSpot integration services to automate your workflows and sync y Serving Orlando, Florida.',
  keywords: 'odoo hubspot integration in orlando, odoo hubspot integration in orlando orlando, software development orlando',
  openGraph: {
    images: ogImage('Odoo HubSpot Integration in Orlando | Syntecho', '/odoo-integration/hubspot/orlando'),
    title: 'Odoo HubSpot Integration in Orlando | Syntecho',
    description: 'Seamlessly connect Odoo with HubSpot. Syntecho provides custom Odoo HubSpot integration services to automate your workflows and sync y Serving Orlando, Florida.',
    type: 'website',
    url: 'https://www.syntecho.com/odoo-integration/hubspot/orlando',
  },
}

export default function OdooIntegrationHubspotOrlandoPage() {
  return (
    <main>
      <OdooIntegrationPage config={odooIntegrationHubspotCityPages.orlando} />
    </main>
  )
}
