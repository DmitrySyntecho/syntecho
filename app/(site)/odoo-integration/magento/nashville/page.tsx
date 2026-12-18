import type { Metadata } from 'next'
import { OdooIntegrationPage } from '@/components/odoo-integration/odoo-integration-page'
import { odooIntegrationMagentoCityPages } from '@/lib/odoo-integration-custom-2-document-content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/odoo-integration/magento/nashville',
  },
  title: 'Odoo Magento Integration in Nashville | Syntecho',
  description: 'Seamlessly connect Odoo with Magento. Syntecho provides custom Odoo Magento integration services to automate your workflows and sy Serving Nashville, Tennessee.',
  keywords: 'odoo magento integration in nashville, odoo magento integration in nashville nashville, software development nashville',
  openGraph: {
    images: ogImage('Odoo Magento Integration in Nashville | Syntecho', '/odoo-integration/magento/nashville'),
    title: 'Odoo Magento Integration in Nashville | Syntecho',
    description: 'Seamlessly connect Odoo with Magento. Syntecho provides custom Odoo Magento integration services to automate your workflows and sy Serving Nashville, Tennessee.',
    type: 'website',
    url: 'https://www.syntecho.com/odoo-integration/magento/nashville',
  },
}

export default function OdooIntegrationMagentoNashvillePage() {
  return (
    <main>
      <OdooIntegrationPage config={odooIntegrationMagentoCityPages.nashville} />
    </main>
  )
}
