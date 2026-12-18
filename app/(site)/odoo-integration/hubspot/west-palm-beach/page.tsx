import type { Metadata } from 'next'
import { OdooIntegrationPage } from '@/components/odoo-integration/odoo-integration-page'
import { odooIntegrationHubspotCityPages } from '@/lib/odoo-integration-custom-2-document-content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/odoo-integration/hubspot/west-palm-beach',
  },
  title: 'Odoo HubSpot Integration in West Palm Beach | Syntecho',
  description: 'Seamlessly connect Odoo with HubSpot. Syntecho provides custom Odoo HubSpot integration services to automate your workflows an Serving West Palm Beach, Florida.',
  keywords: 'odoo hubspot integration in west palm beach, odoo hubspot integration in west palm beach west palm beach, software development west palm beach',
  openGraph: {
    images: ogImage('Odoo HubSpot Integration in West Palm Beach | Syntecho', '/odoo-integration/hubspot/west-palm-beach'),
    title: 'Odoo HubSpot Integration in West Palm Beach | Syntecho',
    description: 'Seamlessly connect Odoo with HubSpot. Syntecho provides custom Odoo HubSpot integration services to automate your workflows an Serving West Palm Beach, Florida.',
    type: 'website',
    url: 'https://www.syntecho.com/odoo-integration/hubspot/west-palm-beach',
  },
}

export default function OdooIntegrationHubspotWestPalmBeachPage() {
  return (
    <main>
      <OdooIntegrationPage config={odooIntegrationHubspotCityPages['west-palm-beach']} />
    </main>
  )
}
