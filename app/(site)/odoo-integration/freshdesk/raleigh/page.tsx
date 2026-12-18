import type { Metadata } from 'next'
import { OdooIntegrationPage } from '@/components/odoo-integration/odoo-integration-page'
import { odooIntegrationFreshdeskCityPages } from '@/lib/odoo-integration-custom-2-document-content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/odoo-integration/freshdesk/raleigh',
  },
  title: 'Odoo Freshdesk Integration in Raleigh | Syntecho',
  description: 'Seamlessly connect Odoo with Freshdesk. Syntecho provides custom Odoo Freshdesk integration services to automate your workflows Serving Raleigh, North Carolina.',
  keywords: 'odoo freshdesk integration in raleigh, odoo freshdesk integration in raleigh raleigh, software development raleigh',
  openGraph: {
    images: ogImage('Odoo Freshdesk Integration in Raleigh | Syntecho', '/odoo-integration/freshdesk/raleigh'),
    title: 'Odoo Freshdesk Integration in Raleigh | Syntecho',
    description: 'Seamlessly connect Odoo with Freshdesk. Syntecho provides custom Odoo Freshdesk integration services to automate your workflows Serving Raleigh, North Carolina.',
    type: 'website',
    url: 'https://www.syntecho.com/odoo-integration/freshdesk/raleigh',
  },
}

export default function OdooIntegrationFreshdeskRaleighPage() {
  return (
    <main>
      <OdooIntegrationPage config={odooIntegrationFreshdeskCityPages.raleigh} />
    </main>
  )
}
