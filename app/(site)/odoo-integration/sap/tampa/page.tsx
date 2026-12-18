import type { Metadata } from 'next'
import { OdooIntegrationPage } from '@/components/odoo-integration/odoo-integration-page'
import { odooIntegrationSapCityPages } from '@/lib/odoo-integration-custom-2-document-content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/odoo-integration/sap/tampa',
  },
  title: 'Odoo SAP Integration in Tampa | Syntecho',
  description: 'Seamlessly connect Odoo with SAP. Syntecho provides custom Odoo SAP integration services to automate your workflows and sync your data. Serving Tampa, Florida.',
  keywords: 'odoo sap integration in tampa, odoo sap integration in tampa tampa, software development tampa',
  openGraph: {
    images: ogImage('Odoo SAP Integration in Tampa | Syntecho', '/odoo-integration/sap/tampa'),
    title: 'Odoo SAP Integration in Tampa | Syntecho',
    description: 'Seamlessly connect Odoo with SAP. Syntecho provides custom Odoo SAP integration services to automate your workflows and sync your data. Serving Tampa, Florida.',
    type: 'website',
    url: 'https://www.syntecho.com/odoo-integration/sap/tampa',
  },
}

export default function OdooIntegrationSapTampaPage() {
  return (
    <main>
      <OdooIntegrationPage config={odooIntegrationSapCityPages.tampa} />
    </main>
  )
}
