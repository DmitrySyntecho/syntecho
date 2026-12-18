import type { Metadata } from 'next'
import { OdooIntegrationPage } from '@/components/odoo-integration/odoo-integration-page'
import { odooIntegrationQuickbooksCityPages } from '@/lib/odoo-integration-custom-2-document-content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/odoo-integration/quickbooks/raleigh',
  },
  title: 'Odoo QuickBooks Integration in Raleigh | Syntecho',
  description: 'Seamlessly connect Odoo with QuickBooks. Syntecho provides custom Odoo QuickBooks integration services to automate your workflo Serving Raleigh, North Carolina.',
  keywords: 'odoo quickbooks integration in raleigh, odoo quickbooks integration in raleigh raleigh, software development raleigh',
  openGraph: {
    images: ogImage('Odoo QuickBooks Integration in Raleigh | Syntecho', '/odoo-integration/quickbooks/raleigh'),
    title: 'Odoo QuickBooks Integration in Raleigh | Syntecho',
    description: 'Seamlessly connect Odoo with QuickBooks. Syntecho provides custom Odoo QuickBooks integration services to automate your workflo Serving Raleigh, North Carolina.',
    type: 'website',
    url: 'https://www.syntecho.com/odoo-integration/quickbooks/raleigh',
  },
}

export default function OdooIntegrationQuickbooksRaleighPage() {
  return (
    <main>
      <OdooIntegrationPage config={odooIntegrationQuickbooksCityPages.raleigh} />
    </main>
  )
}
