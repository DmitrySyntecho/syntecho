import type { Metadata } from 'next'
import { OdooIntegrationPage } from '@/components/odoo-integration/odoo-integration-page'
import { odooIntegrationMagentoCityPages } from '@/lib/odoo-integration-custom-2-document-content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/odoo-integration/magento/orlando',
  },
  title: 'Odoo Magento Integration in Orlando | Syntecho',
  description: 'Seamlessly connect Odoo with Magento. Syntecho provides custom Odoo Magento integration services to automate your workflows and sync y Serving Orlando, Florida.',
  keywords: 'odoo magento integration in orlando, odoo magento integration in orlando orlando, software development orlando',
  openGraph: {
    images: ogImage('Odoo Magento Integration in Orlando | Syntecho', '/odoo-integration/magento/orlando'),
    title: 'Odoo Magento Integration in Orlando | Syntecho',
    description: 'Seamlessly connect Odoo with Magento. Syntecho provides custom Odoo Magento integration services to automate your workflows and sync y Serving Orlando, Florida.',
    type: 'website',
    url: 'https://www.syntecho.com/odoo-integration/magento/orlando',
  },
}

export default function OdooIntegrationMagentoOrlandoPage() {
  return (
    <main>
      <OdooIntegrationPage config={odooIntegrationMagentoCityPages.orlando} />
    </main>
  )
}
