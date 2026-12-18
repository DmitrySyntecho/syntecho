import type { Metadata } from 'next'
import { OdooIntegrationPage } from '@/components/odoo-integration/odoo-integration-page'
import { odooIntegrationHubspotCityPages } from '@/lib/odoo-integration-custom-2-document-content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/odoo-integration/hubspot/tampa',
  },
  title: 'Odoo HubSpot Integration in Tampa | Syntecho',
  description: 'Seamlessly connect Odoo with HubSpot. Syntecho provides custom Odoo HubSpot integration services to automate your workflows and sync you Serving Tampa, Florida.',
  keywords: 'odoo hubspot integration in tampa, odoo hubspot integration in tampa tampa, software development tampa',
  openGraph: {
    images: ogImage('Odoo HubSpot Integration in Tampa | Syntecho', '/odoo-integration/hubspot/tampa'),
    title: 'Odoo HubSpot Integration in Tampa | Syntecho',
    description: 'Seamlessly connect Odoo with HubSpot. Syntecho provides custom Odoo HubSpot integration services to automate your workflows and sync you Serving Tampa, Florida.',
    type: 'website',
    url: 'https://www.syntecho.com/odoo-integration/hubspot/tampa',
  },
}

export default function OdooIntegrationHubspotTampaPage() {
  return (
    <main>
      <OdooIntegrationPage config={odooIntegrationHubspotCityPages.tampa} />
    </main>
  )
}
