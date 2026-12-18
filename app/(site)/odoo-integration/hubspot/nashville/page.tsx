import type { Metadata } from 'next'
import { OdooIntegrationPage } from '@/components/odoo-integration/odoo-integration-page'
import { odooIntegrationHubspotCityPages } from '@/lib/odoo-integration-custom-2-document-content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/odoo-integration/hubspot/nashville',
  },
  title: 'Odoo HubSpot Integration in Nashville | Syntecho',
  description: 'Seamlessly connect Odoo with HubSpot. Syntecho provides custom Odoo HubSpot integration services to automate your workflows and sy Serving Nashville, Tennessee.',
  keywords: 'odoo hubspot integration in nashville, odoo hubspot integration in nashville nashville, software development nashville',
  openGraph: {
    images: ogImage('Odoo HubSpot Integration in Nashville | Syntecho', '/odoo-integration/hubspot/nashville'),
    title: 'Odoo HubSpot Integration in Nashville | Syntecho',
    description: 'Seamlessly connect Odoo with HubSpot. Syntecho provides custom Odoo HubSpot integration services to automate your workflows and sy Serving Nashville, Tennessee.',
    type: 'website',
    url: 'https://www.syntecho.com/odoo-integration/hubspot/nashville',
  },
}

export default function OdooIntegrationHubspotNashvillePage() {
  return (
    <main>
      <OdooIntegrationPage config={odooIntegrationHubspotCityPages.nashville} />
    </main>
  )
}
