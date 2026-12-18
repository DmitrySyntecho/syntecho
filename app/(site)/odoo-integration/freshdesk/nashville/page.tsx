import type { Metadata } from 'next'
import { OdooIntegrationPage } from '@/components/odoo-integration/odoo-integration-page'
import { odooIntegrationFreshdeskCityPages } from '@/lib/odoo-integration-custom-2-document-content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/odoo-integration/freshdesk/nashville',
  },
  title: 'Odoo Freshdesk Integration in Nashville | Syntecho',
  description: 'Seamlessly connect Odoo with Freshdesk. Syntecho provides custom Odoo Freshdesk integration services to automate your workflows an Serving Nashville, Tennessee.',
  keywords: 'odoo freshdesk integration in nashville, odoo freshdesk integration in nashville nashville, software development nashville',
  openGraph: {
    images: ogImage('Odoo Freshdesk Integration in Nashville | Syntecho', '/odoo-integration/freshdesk/nashville'),
    title: 'Odoo Freshdesk Integration in Nashville | Syntecho',
    description: 'Seamlessly connect Odoo with Freshdesk. Syntecho provides custom Odoo Freshdesk integration services to automate your workflows an Serving Nashville, Tennessee.',
    type: 'website',
    url: 'https://www.syntecho.com/odoo-integration/freshdesk/nashville',
  },
}

export default function OdooIntegrationFreshdeskNashvillePage() {
  return (
    <main>
      <OdooIntegrationPage config={odooIntegrationFreshdeskCityPages.nashville} />
    </main>
  )
}
