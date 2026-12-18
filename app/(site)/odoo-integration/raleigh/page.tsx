import type { Metadata } from 'next'
import { OdooIntegrationPage } from '@/components/odoo-integration/odoo-integration-page'
import { odooIntegrationCityPages } from '@/lib/odoo-integration-document-content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/odoo-integration/raleigh',
  },
  title: 'Odoo Integration Services in Raleigh | Syntecho',
  description: 'Syntecho specializes in Odoo integration services in Raleigh, connecting your business systems for streamlined workflows and unified data management.',
  keywords: 'odoo erp integration in raleigh, odoo erp integration in raleigh raleigh, software development raleigh',
  openGraph: {
    images: ogImage('Odoo ERP Integration in Raleigh | Syntecho', '/odoo-integration/raleigh'),
    title: 'Odoo ERP Integration in Raleigh | Syntecho',
    description: 'Syntecho provides expert Odoo integration services to connect your Odoo ERP with third-party tools, platforms, and business sys Serving Raleigh, North Carolina.',
    type: 'website',
    url: 'https://www.syntecho.com/odoo-integration/raleigh',
  },
}

export default function OdooIntegrationRaleighPage() {
  return (
    <main>
      <OdooIntegrationPage config={odooIntegrationCityPages.raleigh} />
    </main>
  )
}
