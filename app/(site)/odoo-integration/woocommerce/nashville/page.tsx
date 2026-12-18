import type { Metadata } from 'next'
import { OdooIntegrationPage } from '@/components/odoo-integration/odoo-integration-page'
import { odooIntegrationWoocommerceCityPages } from '@/lib/odoo-integration-custom-2-document-content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/odoo-integration/woocommerce/nashville',
  },
  title: 'Odoo WooCommerce Integration in Nashville | Syntecho',
  description: 'Seamlessly connect Odoo with WooCommerce. Syntecho provides custom Odoo WooCommerce integration services to automate your workflow Serving Nashville, Tennessee.',
  keywords: 'odoo woocommerce integration in nashville, odoo woocommerce integration in nashville nashville, software development nashville',
  openGraph: {
    images: ogImage('Odoo WooCommerce Integration in Nashville | Syntecho', '/odoo-integration/woocommerce/nashville'),
    title: 'Odoo WooCommerce Integration in Nashville | Syntecho',
    description: 'Seamlessly connect Odoo with WooCommerce. Syntecho provides custom Odoo WooCommerce integration services to automate your workflow Serving Nashville, Tennessee.',
    type: 'website',
    url: 'https://www.syntecho.com/odoo-integration/woocommerce/nashville',
  },
}

export default function OdooIntegrationWoocommerceNashvillePage() {
  return (
    <main>
      <OdooIntegrationPage config={odooIntegrationWoocommerceCityPages.nashville} />
    </main>
  )
}
