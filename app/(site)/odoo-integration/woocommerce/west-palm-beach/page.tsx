import type { Metadata } from 'next'
import { OdooIntegrationPage } from '@/components/odoo-integration/odoo-integration-page'
import { odooIntegrationWoocommerceCityPages } from '@/lib/odoo-integration-custom-2-document-content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/odoo-integration/woocommerce/west-palm-beach',
  },
  title: 'Odoo WooCommerce Integration in West Palm Beach | Syntecho',
  description: 'Seamlessly connect Odoo with WooCommerce. Syntecho provides custom Odoo WooCommerce integration services to automate your work Serving West Palm Beach, Florida.',
  keywords: 'odoo woocommerce integration in west palm beach, odoo woocommerce integration in west palm beach west palm beach, software development west palm beach',
  openGraph: {
    images: ogImage('Odoo WooCommerce Integration in West Palm Beach | Syntecho', '/odoo-integration/woocommerce/west-palm-beach'),
    title: 'Odoo WooCommerce Integration in West Palm Beach | Syntecho',
    description: 'Seamlessly connect Odoo with WooCommerce. Syntecho provides custom Odoo WooCommerce integration services to automate your work Serving West Palm Beach, Florida.',
    type: 'website',
    url: 'https://www.syntecho.com/odoo-integration/woocommerce/west-palm-beach',
  },
}

export default function OdooIntegrationWoocommerceWestPalmBeachPage() {
  return (
    <main>
      <OdooIntegrationPage config={odooIntegrationWoocommerceCityPages['west-palm-beach']} />
    </main>
  )
}
