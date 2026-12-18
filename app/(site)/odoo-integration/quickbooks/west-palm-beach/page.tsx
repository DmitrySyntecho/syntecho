import type { Metadata } from 'next'
import { OdooIntegrationPage } from '@/components/odoo-integration/odoo-integration-page'
import { odooIntegrationQuickbooksCityPages } from '@/lib/odoo-integration-custom-2-document-content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/odoo-integration/quickbooks/west-palm-beach',
  },
  title: 'Odoo QuickBooks Integration in West Palm Beach | Syntecho',
  description: 'Seamlessly connect Odoo with QuickBooks. Syntecho provides custom Odoo QuickBooks integration services to automate your workfl Serving West Palm Beach, Florida.',
  keywords: 'odoo quickbooks integration in west palm beach, odoo quickbooks integration in west palm beach west palm beach, software development west palm beach',
  openGraph: {
    images: ogImage('Odoo QuickBooks Integration in West Palm Beach | Syntecho', '/odoo-integration/quickbooks/west-palm-beach'),
    title: 'Odoo QuickBooks Integration in West Palm Beach | Syntecho',
    description: 'Seamlessly connect Odoo with QuickBooks. Syntecho provides custom Odoo QuickBooks integration services to automate your workfl Serving West Palm Beach, Florida.',
    type: 'website',
    url: 'https://www.syntecho.com/odoo-integration/quickbooks/west-palm-beach',
  },
}

export default function OdooIntegrationQuickbooksWestPalmBeachPage() {
  return (
    <main>
      <OdooIntegrationPage config={odooIntegrationQuickbooksCityPages['west-palm-beach']} />
    </main>
  )
}
