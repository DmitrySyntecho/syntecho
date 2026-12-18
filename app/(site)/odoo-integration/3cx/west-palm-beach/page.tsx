import type { Metadata } from 'next'
import { OdooIntegrationPage } from '@/components/odoo-integration/odoo-integration-page'
import { odooIntegration3cxCityPages } from '@/lib/odoo-integration-custom-2-document-content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/odoo-integration/3cx/west-palm-beach',
  },
  title: 'Odoo 3CX Integration in West Palm Beach | Syntecho',
  description: 'Seamlessly connect Odoo with 3CX. Syntecho provides custom Odoo 3CX integration services to automate your workflows and sync y Serving West Palm Beach, Florida.',
  keywords: 'odoo 3cx integration in west palm beach, odoo 3cx integration in west palm beach west palm beach, software development west palm beach',
  openGraph: {
    images: ogImage('Odoo 3CX Integration in West Palm Beach | Syntecho', '/odoo-integration/3cx/west-palm-beach'),
    title: 'Odoo 3CX Integration in West Palm Beach | Syntecho',
    description: 'Seamlessly connect Odoo with 3CX. Syntecho provides custom Odoo 3CX integration services to automate your workflows and sync y Serving West Palm Beach, Florida.',
    type: 'website',
    url: 'https://www.syntecho.com/odoo-integration/3cx/west-palm-beach',
  },
}

export default function OdooIntegration3CxWestPalmBeachPage() {
  return (
    <main>
      <OdooIntegrationPage config={odooIntegration3cxCityPages['west-palm-beach']} />
    </main>
  )
}
