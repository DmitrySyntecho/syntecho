import type { Metadata } from 'next'
import { OdooIntegrationPage } from '@/components/odoo-integration/odoo-integration-page'
import { odooIntegrationSapCityPages } from '@/lib/odoo-integration-custom-2-document-content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/odoo-integration/sap/orlando',
  },
  title: 'Odoo SAP Integration in Orlando | Syntecho',
  description: 'Seamlessly connect Odoo with SAP. Syntecho provides custom Odoo SAP integration services to automate your workflows and sync your data Serving Orlando, Florida.',
  keywords: 'odoo sap integration in orlando, odoo sap integration in orlando orlando, software development orlando',
  openGraph: {
    images: ogImage('Odoo SAP Integration in Orlando | Syntecho', '/odoo-integration/sap/orlando'),
    title: 'Odoo SAP Integration in Orlando | Syntecho',
    description: 'Seamlessly connect Odoo with SAP. Syntecho provides custom Odoo SAP integration services to automate your workflows and sync your data Serving Orlando, Florida.',
    type: 'website',
    url: 'https://www.syntecho.com/odoo-integration/sap/orlando',
  },
}

export default function OdooIntegrationSapOrlandoPage() {
  return (
    <main>
      <OdooIntegrationPage config={odooIntegrationSapCityPages.orlando} />
    </main>
  )
}
