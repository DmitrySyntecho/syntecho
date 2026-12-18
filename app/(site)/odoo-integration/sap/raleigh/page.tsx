import type { Metadata } from 'next'
import { OdooIntegrationPage } from '@/components/odoo-integration/odoo-integration-page'
import { odooIntegrationSapCityPages } from '@/lib/odoo-integration-custom-2-document-content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/odoo-integration/sap/raleigh',
  },
  title: 'Odoo SAP Integration in Raleigh | Syntecho',
  description: 'Seamlessly connect Odoo with SAP. Syntecho provides custom Odoo SAP integration services to automate your workflows and sync yo Serving Raleigh, North Carolina.',
  keywords: 'odoo sap integration in raleigh, odoo sap integration in raleigh raleigh, software development raleigh',
  openGraph: {
    images: ogImage('Odoo SAP Integration in Raleigh | Syntecho', '/odoo-integration/sap/raleigh'),
    title: 'Odoo SAP Integration in Raleigh | Syntecho',
    description: 'Seamlessly connect Odoo with SAP. Syntecho provides custom Odoo SAP integration services to automate your workflows and sync yo Serving Raleigh, North Carolina.',
    type: 'website',
    url: 'https://www.syntecho.com/odoo-integration/sap/raleigh',
  },
}

export default function OdooIntegrationSapRaleighPage() {
  return (
    <main>
      <OdooIntegrationPage config={odooIntegrationSapCityPages.raleigh} />
    </main>
  )
}
