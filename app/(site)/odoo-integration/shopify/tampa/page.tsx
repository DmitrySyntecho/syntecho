import type { Metadata } from 'next'
import { OdooIntegrationPage } from '@/components/odoo-integration/odoo-integration-page'
import { odooIntegrationShopifyCityPages } from '@/lib/odoo-integration-custom-2-document-content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/odoo-integration/shopify/tampa',
  },
  title: 'Odoo Shopify Integration in Tampa | Syntecho',
  description: 'Seamlessly connect Odoo with Shopify. Syntecho provides custom Odoo Shopify integration services to automate your workflows and sync you Serving Tampa, Florida.',
  keywords: 'odoo shopify integration in tampa, odoo shopify integration in tampa tampa, software development tampa',
  openGraph: {
    images: ogImage('Odoo Shopify Integration in Tampa | Syntecho', '/odoo-integration/shopify/tampa'),
    title: 'Odoo Shopify Integration in Tampa | Syntecho',
    description: 'Seamlessly connect Odoo with Shopify. Syntecho provides custom Odoo Shopify integration services to automate your workflows and sync you Serving Tampa, Florida.',
    type: 'website',
    url: 'https://www.syntecho.com/odoo-integration/shopify/tampa',
  },
}

export default function OdooIntegrationShopifyTampaPage() {
  return (
    <main>
      <OdooIntegrationPage config={odooIntegrationShopifyCityPages.tampa} />
    </main>
  )
}
