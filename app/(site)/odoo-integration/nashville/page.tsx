import type { Metadata } from 'next'
import { OdooIntegrationPage } from '@/components/odoo-integration/odoo-integration-page'
import { odooIntegrationCityPages } from '@/lib/odoo-integration-document-content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/odoo-integration/nashville',
  },
  title: 'Odoo Integration Services in Nashville | Syntecho',
  description: 'Syntecho specializes in Odoo integration services in Nashville, connecting your business systems for streamlined workflows and unified data management.',
  keywords: 'odoo erp integration in nashville, odoo erp integration in nashville nashville, software development nashville',
  openGraph: {
    images: ogImage('Odoo ERP Integration in Nashville | Syntecho', '/odoo-integration/nashville'),
    title: 'Odoo ERP Integration in Nashville | Syntecho',
    description: 'Syntecho provides expert Odoo integration services to connect your Odoo ERP with third-party tools, platforms, and business system Serving Nashville, Tennessee.',
    type: 'website',
    url: 'https://www.syntecho.com/odoo-integration/nashville',
  },
}

export default function OdooIntegrationNashvillePage() {
  return (
    <main>
      <OdooIntegrationPage config={odooIntegrationCityPages.nashville} />
    </main>
  )
}
