import type { Metadata } from 'next'
import { OdooIntegrationPage } from '@/components/odoo-integration/odoo-integration-page'
import { odooIntegrationCityPages } from '@/lib/odoo-integration-document-content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/odoo-integration/tampa',
  },
  title: 'Odoo Integration Services in Tampa | Syntecho',
  description: 'Syntecho specializes in Odoo integration services in Tampa, connecting your business systems for streamlined workflows and unified data management.',
  keywords: 'odoo erp integration in tampa, odoo erp integration in tampa tampa, software development tampa',
  openGraph: {
    images: ogImage('Odoo ERP Integration in Tampa | Syntecho', '/odoo-integration/tampa'),
    title: 'Odoo ERP Integration in Tampa | Syntecho',
    description: 'Syntecho provides expert Odoo integration services to connect your Odoo ERP with third-party tools, platforms, and business systems. Serving Tampa, Florida.',
    type: 'website',
    url: 'https://www.syntecho.com/odoo-integration/tampa',
  },
}

export default function OdooIntegrationTampaPage() {
  return (
    <main>
      <OdooIntegrationPage config={odooIntegrationCityPages.tampa} />
    </main>
  )
}
