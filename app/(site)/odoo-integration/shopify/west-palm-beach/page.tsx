import type { Metadata } from 'next'
import { OdooIntegrationPage } from '@/components/odoo-integration/odoo-integration-page'
import { odooIntegrationShopifyCityPages } from '@/lib/odoo-integration-custom-2-document-content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/odoo-integration/shopify/west-palm-beach',
  },
  title: 'Odoo Shopify Integration in West Palm Beach | Syntecho',
  description: 'Seamlessly connect Odoo with Shopify. Syntecho provides custom Odoo Shopify integration services to automate your workflows an Serving West Palm Beach, Florida.',
  keywords: 'odoo shopify integration in west palm beach, odoo shopify integration in west palm beach west palm beach, software development west palm beach',
  openGraph: {
    images: ogImage('Odoo Shopify Integration in West Palm Beach | Syntecho', '/odoo-integration/shopify/west-palm-beach'),
    title: 'Odoo Shopify Integration in West Palm Beach | Syntecho',
    description: 'Seamlessly connect Odoo with Shopify. Syntecho provides custom Odoo Shopify integration services to automate your workflows an Serving West Palm Beach, Florida.',
    type: 'website',
    url: 'https://www.syntecho.com/odoo-integration/shopify/west-palm-beach',
  },
}

export default function OdooIntegrationShopifyWestPalmBeachPage() {
  return (
    <main>
      <OdooIntegrationPage config={odooIntegrationShopifyCityPages['west-palm-beach']} />
    </main>
  )
}
