import type { Metadata } from 'next'
import { OdooIntegrationPage } from '@/components/odoo-integration/odoo-integration-page'
import { odooIntegrationShopifyCityPages } from '@/lib/odoo-integration-custom-2-document-content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/odoo-integration/shopify/nashville',
  },
  title: 'Odoo Shopify Integration in Nashville | Syntecho',
  description: 'Seamlessly connect Odoo with Shopify. Syntecho provides custom Odoo Shopify integration services to automate your workflows and sy Serving Nashville, Tennessee.',
  keywords: 'odoo shopify integration in nashville, odoo shopify integration in nashville nashville, software development nashville',
  openGraph: {
    images: ogImage('Odoo Shopify Integration in Nashville | Syntecho', '/odoo-integration/shopify/nashville'),
    title: 'Odoo Shopify Integration in Nashville | Syntecho',
    description: 'Seamlessly connect Odoo with Shopify. Syntecho provides custom Odoo Shopify integration services to automate your workflows and sy Serving Nashville, Tennessee.',
    type: 'website',
    url: 'https://www.syntecho.com/odoo-integration/shopify/nashville',
  },
}

export default function OdooIntegrationShopifyNashvillePage() {
  return (
    <main>
      <OdooIntegrationPage config={odooIntegrationShopifyCityPages.nashville} />
    </main>
  )
}
