import type { Metadata } from 'next'
import { OdooIntegrationPage } from '@/components/odoo-integration/odoo-integration-page'
import { odooIntegrationQuickbooksCityPages } from '@/lib/odoo-integration-custom-2-document-content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/odoo-integration/quickbooks/orlando',
  },
  title: 'Odoo QuickBooks Integration in Orlando | Syntecho',
  description: 'Seamlessly connect Odoo with QuickBooks. Syntecho provides custom Odoo QuickBooks integration services to automate your workflows Serving Orlando, Florida.',
  keywords: 'odoo quickbooks integration in orlando, odoo quickbooks integration in orlando orlando, software development orlando',
  openGraph: {
    images: ogImage('Odoo QuickBooks Integration in Orlando | Syntecho', '/odoo-integration/quickbooks/orlando'),
    title: 'Odoo QuickBooks Integration in Orlando | Syntecho',
    description: 'Seamlessly connect Odoo with QuickBooks. Syntecho provides custom Odoo QuickBooks integration services to automate your workflows Serving Orlando, Florida.',
    type: 'website',
    url: 'https://www.syntecho.com/odoo-integration/quickbooks/orlando',
  },
}

export default function OdooIntegrationQuickbooksOrlandoPage() {
  return (
    <main>
      <OdooIntegrationPage config={odooIntegrationQuickbooksCityPages.orlando} />
    </main>
  )
}
