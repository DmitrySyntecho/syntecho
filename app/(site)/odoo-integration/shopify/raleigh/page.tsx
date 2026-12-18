import type { Metadata } from 'next'
import { OdooIntegrationPage } from '@/components/odoo-integration/odoo-integration-page'
import { odooIntegrationShopifyCityPages } from '@/lib/odoo-integration-custom-2-document-content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/odoo-integration/shopify/raleigh',
  },
  title: 'Odoo Shopify Integration in Raleigh | Syntecho',
  description: 'Seamlessly connect Odoo with Shopify. Syntecho provides custom Odoo Shopify integration services to automate your workflows and Serving Raleigh, North Carolina.',
  keywords: 'odoo shopify integration in raleigh, odoo shopify integration in raleigh raleigh, software development raleigh',
  openGraph: {
    images: ogImage('Odoo Shopify Integration in Raleigh | Syntecho', '/odoo-integration/shopify/raleigh'),
    title: 'Odoo Shopify Integration in Raleigh | Syntecho',
    description: 'Seamlessly connect Odoo with Shopify. Syntecho provides custom Odoo Shopify integration services to automate your workflows and Serving Raleigh, North Carolina.',
    type: 'website',
    url: 'https://www.syntecho.com/odoo-integration/shopify/raleigh',
  },
}

export default function OdooIntegrationShopifyRaleighPage() {
  return (
    <main>
      <OdooIntegrationPage config={odooIntegrationShopifyCityPages.raleigh} />
    </main>
  )
}
