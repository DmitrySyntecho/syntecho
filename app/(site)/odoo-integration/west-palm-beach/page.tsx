import type { Metadata } from 'next'
import { OdooIntegrationPage } from '@/components/odoo-integration/odoo-integration-page'
import { odooIntegrationCityPages } from '@/lib/odoo-integration-document-content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/odoo-integration/west-palm-beach',
  },
  title: 'Odoo Integration Services in West Palm Beach | Syntecho',
  description: 'Syntecho specializes in Odoo integration services in West Palm Beach, connecting your business systems for streamlined workflows and unified data management.',
  keywords: 'odoo erp integration in west palm beach, odoo erp integration in west palm beach west palm beach, software development west palm beach',
  openGraph: {
    images: ogImage('Odoo ERP Integration in West Palm Beach | Syntecho', '/odoo-integration/west-palm-beach'),
    title: 'Odoo ERP Integration in West Palm Beach | Syntecho',
    description: 'Syntecho provides expert Odoo integration services to connect your Odoo ERP with third-party tools, platforms, and business sy Serving West Palm Beach, Florida.',
    type: 'website',
    url: 'https://www.syntecho.com/odoo-integration/west-palm-beach',
  },
}

export default function OdooIntegrationWestPalmBeachPage() {
  return (
    <main>
      <OdooIntegrationPage config={odooIntegrationCityPages['west-palm-beach']} />
    </main>
  )
}
