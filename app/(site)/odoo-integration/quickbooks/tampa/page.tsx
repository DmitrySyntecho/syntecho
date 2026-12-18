import type { Metadata } from 'next'
import { OdooIntegrationPage } from '@/components/odoo-integration/odoo-integration-page'
import { odooIntegrationQuickbooksCityPages } from '@/lib/odoo-integration-custom-2-document-content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/odoo-integration/quickbooks/tampa',
  },
  title: 'Odoo QuickBooks Integration in Tampa | Syntecho',
  description: 'Seamlessly connect Odoo with QuickBooks. Syntecho provides custom Odoo QuickBooks integration services to automate your workflows and sy Serving Tampa, Florida.',
  keywords: 'odoo quickbooks integration in tampa, odoo quickbooks integration in tampa tampa, software development tampa',
  openGraph: {
    images: ogImage('Odoo QuickBooks Integration in Tampa | Syntecho', '/odoo-integration/quickbooks/tampa'),
    title: 'Odoo QuickBooks Integration in Tampa | Syntecho',
    description: 'Seamlessly connect Odoo with QuickBooks. Syntecho provides custom Odoo QuickBooks integration services to automate your workflows and sy Serving Tampa, Florida.',
    type: 'website',
    url: 'https://www.syntecho.com/odoo-integration/quickbooks/tampa',
  },
}

export default function OdooIntegrationQuickbooksTampaPage() {
  return (
    <main>
      <OdooIntegrationPage config={odooIntegrationQuickbooksCityPages.tampa} />
    </main>
  )
}
