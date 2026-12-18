import type { Metadata } from 'next'
import { OdooIntegrationPage } from '@/components/odoo-integration/odoo-integration-page'
import { odooIntegrationMagentoCityPages } from '@/lib/odoo-integration-custom-2-document-content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/odoo-integration/magento/tampa',
  },
  title: 'Odoo Magento Integration in Tampa | Syntecho',
  description: 'Seamlessly connect Odoo with Magento. Syntecho provides custom Odoo Magento integration services to automate your workflows and sync you Serving Tampa, Florida.',
  keywords: 'odoo magento integration in tampa, odoo magento integration in tampa tampa, software development tampa',
  openGraph: {
    images: ogImage('Odoo Magento Integration in Tampa | Syntecho', '/odoo-integration/magento/tampa'),
    title: 'Odoo Magento Integration in Tampa | Syntecho',
    description: 'Seamlessly connect Odoo with Magento. Syntecho provides custom Odoo Magento integration services to automate your workflows and sync you Serving Tampa, Florida.',
    type: 'website',
    url: 'https://www.syntecho.com/odoo-integration/magento/tampa',
  },
}

export default function OdooIntegrationMagentoTampaPage() {
  return (
    <main>
      <OdooIntegrationPage config={odooIntegrationMagentoCityPages.tampa} />
    </main>
  )
}
