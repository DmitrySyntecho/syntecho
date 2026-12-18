import type { Metadata } from 'next'
import { OdooIntegrationPage } from '@/components/odoo-integration/odoo-integration-page'
import { odooIntegrationFreshdeskCityPages } from '@/lib/odoo-integration-custom-2-document-content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/odoo-integration/freshdesk/west-palm-beach',
  },
  title: 'Odoo Freshdesk Integration in West Palm Beach | Syntecho',
  description: 'Seamlessly connect Odoo with Freshdesk. Syntecho provides custom Odoo Freshdesk integration services to automate your workflow Serving West Palm Beach, Florida.',
  keywords: 'odoo freshdesk integration in west palm beach, odoo freshdesk integration in west palm beach west palm beach, software development west palm beach',
  openGraph: {
    images: ogImage('Odoo Freshdesk Integration in West Palm Beach | Syntecho', '/odoo-integration/freshdesk/west-palm-beach'),
    title: 'Odoo Freshdesk Integration in West Palm Beach | Syntecho',
    description: 'Seamlessly connect Odoo with Freshdesk. Syntecho provides custom Odoo Freshdesk integration services to automate your workflow Serving West Palm Beach, Florida.',
    type: 'website',
    url: 'https://www.syntecho.com/odoo-integration/freshdesk/west-palm-beach',
  },
}

export default function OdooIntegrationFreshdeskWestPalmBeachPage() {
  return (
    <main>
      <OdooIntegrationPage config={odooIntegrationFreshdeskCityPages['west-palm-beach']} />
    </main>
  )
}
