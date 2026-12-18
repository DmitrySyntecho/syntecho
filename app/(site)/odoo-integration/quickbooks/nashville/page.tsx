import type { Metadata } from 'next'
import { OdooIntegrationPage } from '@/components/odoo-integration/odoo-integration-page'
import { odooIntegrationQuickbooksCityPages } from '@/lib/odoo-integration-custom-2-document-content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/odoo-integration/quickbooks/nashville',
  },
  title: 'Odoo QuickBooks Integration in Nashville | Syntecho',
  description: 'Seamlessly connect Odoo with QuickBooks. Syntecho provides custom Odoo QuickBooks integration services to automate your Serving Nashville, Tennessee.',
  keywords: 'odoo quickbooks integration in nashville, odoo quickbooks integration in nashville nashville, software development nashville',
  openGraph: {
    images: ogImage('Odoo QuickBooks Integration in Nashville | Syntecho', '/odoo-integration/quickbooks/nashville'),
    title: 'Odoo QuickBooks Integration in Nashville | Syntecho',
    description: 'Seamlessly connect Odoo with QuickBooks. Syntecho provides custom Odoo QuickBooks integration services to automate your Serving Nashville, Tennessee.',
    type: 'website',
    url: 'https://www.syntecho.com/odoo-integration/quickbooks/nashville',
  },
}

export default function OdooIntegrationQuickbooksNashvillePage() {
  return (
    <main>
      <OdooIntegrationPage config={odooIntegrationQuickbooksCityPages.nashville} />
    </main>
  )
}
