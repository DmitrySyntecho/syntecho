import type { Metadata } from 'next'
import { OdooIntegrationPage } from '@/components/odoo-integration/odoo-integration-page'
import { odooIntegrationSapCityPages } from '@/lib/odoo-integration-custom-2-document-content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/odoo-integration/sap/west-palm-beach',
  },
  title: 'Odoo SAP Integration in West Palm Beach | Syntecho',
  description: 'Seamlessly connect Odoo with SAP. Syntecho provides custom Odoo SAP integration services to automate your workflows and sync y Serving West Palm Beach, Florida.',
  keywords: 'odoo sap integration in west palm beach, odoo sap integration in west palm beach west palm beach, software development west palm beach',
  openGraph: {
    images: ogImage('Odoo SAP Integration in West Palm Beach | Syntecho', '/odoo-integration/sap/west-palm-beach'),
    title: 'Odoo SAP Integration in West Palm Beach | Syntecho',
    description: 'Seamlessly connect Odoo with SAP. Syntecho provides custom Odoo SAP integration services to automate your workflows and sync y Serving West Palm Beach, Florida.',
    type: 'website',
    url: 'https://www.syntecho.com/odoo-integration/sap/west-palm-beach',
  },
}

export default function OdooIntegrationSapWestPalmBeachPage() {
  return (
    <main>
      <OdooIntegrationPage config={odooIntegrationSapCityPages['west-palm-beach']} />
    </main>
  )
}
