import type { Metadata } from 'next'
import { OdooIntegrationPage } from '@/components/odoo-integration/odoo-integration-page'
import { odooIntegrationMagentoCityPages } from '@/lib/odoo-integration-custom-2-document-content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/odoo-integration/magento/west-palm-beach',
  },
  title: 'Odoo Magento Integration in West Palm Beach | Syntecho',
  description: 'Seamlessly connect Odoo with Magento. Syntecho provides custom Odoo Magento integration services to automate your workflows an Serving West Palm Beach, Florida.',
  keywords: 'odoo magento integration in west palm beach, odoo magento integration in west palm beach west palm beach, software development west palm beach',
  openGraph: {
    images: ogImage('Odoo Magento Integration in West Palm Beach | Syntecho', '/odoo-integration/magento/west-palm-beach'),
    title: 'Odoo Magento Integration in West Palm Beach | Syntecho',
    description: 'Seamlessly connect Odoo with Magento. Syntecho provides custom Odoo Magento integration services to automate your workflows an Serving West Palm Beach, Florida.',
    type: 'website',
    url: 'https://www.syntecho.com/odoo-integration/magento/west-palm-beach',
  },
}

export default function OdooIntegrationMagentoWestPalmBeachPage() {
  return (
    <main>
      <OdooIntegrationPage config={odooIntegrationMagentoCityPages['west-palm-beach']} />
    </main>
  )
}
