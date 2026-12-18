import type { Metadata } from 'next'
import { OdooIntegrationPage } from '@/components/odoo-integration/odoo-integration-page'
import { odooIntegrationFreshdeskCityPages } from '@/lib/odoo-integration-custom-2-document-content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/odoo-integration/freshdesk/tampa',
  },
  title: 'Odoo Freshdesk Integration in Tampa | Syntecho',
  description: 'Seamlessly connect Odoo with Freshdesk. Syntecho provides custom Odoo Freshdesk integration services to automate your workflows and sync Serving Tampa, Florida.',
  keywords: 'odoo freshdesk integration in tampa, odoo freshdesk integration in tampa tampa, software development tampa',
  openGraph: {
    images: ogImage('Odoo Freshdesk Integration in Tampa | Syntecho', '/odoo-integration/freshdesk/tampa'),
    title: 'Odoo Freshdesk Integration in Tampa | Syntecho',
    description: 'Seamlessly connect Odoo with Freshdesk. Syntecho provides custom Odoo Freshdesk integration services to automate your workflows and sync Serving Tampa, Florida.',
    type: 'website',
    url: 'https://www.syntecho.com/odoo-integration/freshdesk/tampa',
  },
}

export default function OdooIntegrationFreshdeskTampaPage() {
  return (
    <main>
      <OdooIntegrationPage config={odooIntegrationFreshdeskCityPages.tampa} />
    </main>
  )
}
