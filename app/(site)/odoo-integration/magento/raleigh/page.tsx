import type { Metadata } from 'next'
import { OdooIntegrationPage } from '@/components/odoo-integration/odoo-integration-page'
import { odooIntegrationMagentoCityPages } from '@/lib/odoo-integration-custom-2-document-content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/odoo-integration/magento/raleigh',
  },
  title: 'Odoo Magento Integration in Raleigh | Syntecho',
  description: 'Seamlessly connect Odoo with Magento. Syntecho provides custom Odoo Magento integration services to automate your workflows and Serving Raleigh, North Carolina.',
  keywords: 'odoo magento integration in raleigh, odoo magento integration in raleigh raleigh, software development raleigh',
  openGraph: {
    images: ogImage('Odoo Magento Integration in Raleigh | Syntecho', '/odoo-integration/magento/raleigh'),
    title: 'Odoo Magento Integration in Raleigh | Syntecho',
    description: 'Seamlessly connect Odoo with Magento. Syntecho provides custom Odoo Magento integration services to automate your workflows and Serving Raleigh, North Carolina.',
    type: 'website',
    url: 'https://www.syntecho.com/odoo-integration/magento/raleigh',
  },
}

export default function OdooIntegrationMagentoRaleighPage() {
  return (
    <main>
      <OdooIntegrationPage config={odooIntegrationMagentoCityPages.raleigh} />
    </main>
  )
}
