import type { Metadata } from 'next'
import { OdooIntegrationPage } from '@/components/odoo-integration/odoo-integration-page'
import { odooIntegrationSapCityPages } from '@/lib/odoo-integration-custom-2-document-content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/odoo-integration/sap/nashville',
  },
  title: 'Odoo SAP Integration in Nashville | Syntecho',
  description: 'Seamlessly connect Odoo with SAP. Syntecho provides custom Odoo SAP integration services to automate your workflows and sync Serving Nashville, Tennessee.',
  keywords: 'odoo sap integration in nashville, odoo sap integration in nashville nashville, software development nashville',
  openGraph: {
    images: ogImage('Odoo SAP Integration in Nashville | Syntecho', '/odoo-integration/sap/nashville'),
    title: 'Odoo SAP Integration in Nashville | Syntecho',
    description: 'Seamlessly connect Odoo with SAP. Syntecho provides custom Odoo SAP integration services to automate your workflows and sync Serving Nashville, Tennessee.',
    type: 'website',
    url: 'https://www.syntecho.com/odoo-integration/sap/nashville',
  },
}

export default function OdooIntegrationSapNashvillePage() {
  return (
    <main>
      <OdooIntegrationPage config={odooIntegrationSapCityPages.nashville} />
    </main>
  )
}
