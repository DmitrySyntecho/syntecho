import type { Metadata } from 'next'
import { OdooIntegrationPage } from '@/components/odoo-integration/odoo-integration-page'
import { odooIntegrationHubspotCityPages } from '@/lib/odoo-integration-custom-2-document-content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/odoo-integration/hubspot/raleigh',
  },
  title: 'Odoo HubSpot Integration in Raleigh | Syntecho',
  description: 'Seamlessly connect Odoo with HubSpot. Syntecho provides custom Odoo HubSpot integration services to automate your workflows and Serving Raleigh, North Carolina.',
  keywords: 'odoo hubspot integration in raleigh, odoo hubspot integration in raleigh raleigh, software development raleigh',
  openGraph: {
    images: ogImage('Odoo HubSpot Integration in Raleigh | Syntecho', '/odoo-integration/hubspot/raleigh'),
    title: 'Odoo HubSpot Integration in Raleigh | Syntecho',
    description: 'Seamlessly connect Odoo with HubSpot. Syntecho provides custom Odoo HubSpot integration services to automate your workflows and Serving Raleigh, North Carolina.',
    type: 'website',
    url: 'https://www.syntecho.com/odoo-integration/hubspot/raleigh',
  },
}

export default function OdooIntegrationHubspotRaleighPage() {
  return (
    <main>
      <OdooIntegrationPage config={odooIntegrationHubspotCityPages.raleigh} />
    </main>
  )
}
