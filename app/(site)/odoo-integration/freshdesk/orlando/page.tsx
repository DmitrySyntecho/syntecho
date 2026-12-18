import type { Metadata } from 'next'
import { OdooIntegrationPage } from '@/components/odoo-integration/odoo-integration-page'
import { odooIntegrationFreshdeskCityPages } from '@/lib/odoo-integration-custom-2-document-content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/odoo-integration/freshdesk/orlando',
  },
  title: 'Odoo Freshdesk Integration in Orlando | Syntecho',
  description: 'Seamlessly connect Odoo with Freshdesk. Syntecho provides custom Odoo Freshdesk integration services to automate your workflows and sy Serving Orlando, Florida.',
  keywords: 'odoo freshdesk integration in orlando, odoo freshdesk integration in orlando orlando, software development orlando',
  openGraph: {
    images: ogImage('Odoo Freshdesk Integration in Orlando | Syntecho', '/odoo-integration/freshdesk/orlando'),
    title: 'Odoo Freshdesk Integration in Orlando | Syntecho',
    description: 'Seamlessly connect Odoo with Freshdesk. Syntecho provides custom Odoo Freshdesk integration services to automate your workflows and sy Serving Orlando, Florida.',
    type: 'website',
    url: 'https://www.syntecho.com/odoo-integration/freshdesk/orlando',
  },
}

export default function OdooIntegrationFreshdeskOrlandoPage() {
  return (
    <main>
      <OdooIntegrationPage config={odooIntegrationFreshdeskCityPages.orlando} />
    </main>
  )
}
