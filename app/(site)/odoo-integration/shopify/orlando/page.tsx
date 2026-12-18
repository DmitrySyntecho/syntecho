import type { Metadata } from 'next'
import { OdooIntegrationPage } from '@/components/odoo-integration/odoo-integration-page'
import { odooIntegrationShopifyCityPages } from '@/lib/odoo-integration-custom-2-document-content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/odoo-integration/shopify/orlando',
  },
  title: 'Odoo Shopify Integration in Orlando | Syntecho',
  description: 'Seamlessly connect Odoo with Shopify. Syntecho provides custom Odoo Shopify integration services to automate your workflows and sync y Serving Orlando, Florida.',
  keywords: 'odoo shopify integration in orlando, odoo shopify integration in orlando orlando, software development orlando',
  openGraph: {
    images: ogImage('Odoo Shopify Integration in Orlando | Syntecho', '/odoo-integration/shopify/orlando'),
    title: 'Odoo Shopify Integration in Orlando | Syntecho',
    description: 'Seamlessly connect Odoo with Shopify. Syntecho provides custom Odoo Shopify integration services to automate your workflows and sync y Serving Orlando, Florida.',
    type: 'website',
    url: 'https://www.syntecho.com/odoo-integration/shopify/orlando',
  },
}

export default function OdooIntegrationShopifyOrlandoPage() {
  return (
    <main>
      <OdooIntegrationPage config={odooIntegrationShopifyCityPages.orlando} />
    </main>
  )
}
