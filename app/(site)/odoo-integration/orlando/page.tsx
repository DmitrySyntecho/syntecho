import type { Metadata } from 'next'
import { OdooIntegrationPage } from '@/components/odoo-integration/odoo-integration-page'
import { odooIntegrationCityPages } from '@/lib/odoo-integration-document-content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/odoo-integration/orlando',
  },
  title: 'Odoo Integration Services in Orlando | Syntecho',
  description: 'Syntecho specializes in Odoo integration services in Orlando, connecting your business systems for streamlined workflows and unified data management.',
  keywords: 'odoo erp integration in orlando, odoo erp integration in orlando orlando, software development orlando',
  openGraph: {
    images: ogImage('Odoo ERP Integration in Orlando | Syntecho', '/odoo-integration/orlando'),
    title: 'Odoo ERP Integration in Orlando | Syntecho',
    description: 'Syntecho provides expert Odoo integration services to connect your Odoo ERP with third-party tools, platforms, and business systems. Serving Orlando, Florida.',
    type: 'website',
    url: 'https://www.syntecho.com/odoo-integration/orlando',
  },
}

export default function OdooIntegrationOrlandoPage() {
  return (
    <main>
      <OdooIntegrationPage config={odooIntegrationCityPages.orlando} />
    </main>
  )
}
