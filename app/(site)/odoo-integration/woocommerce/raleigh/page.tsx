import type { Metadata } from 'next'
import { OdooIntegrationPage } from '@/components/odoo-integration/odoo-integration-page'
import { odooIntegrationWoocommerceCityPages } from '@/lib/odoo-integration-custom-2-document-content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/odoo-integration/woocommerce/raleigh',
  },
  title: 'Odoo WooCommerce Integration in Raleigh | Syntecho',
  description: 'Seamlessly connect Odoo with WooCommerce. Syntecho provides custom Odoo WooCommerce integration services to automate your workf Serving Raleigh, North Carolina.',
  keywords: 'odoo woocommerce integration in raleigh, odoo woocommerce integration in raleigh raleigh, software development raleigh',
  openGraph: {
    images: ogImage('Odoo WooCommerce Integration in Raleigh | Syntecho', '/odoo-integration/woocommerce/raleigh'),
    title: 'Odoo WooCommerce Integration in Raleigh | Syntecho',
    description: 'Seamlessly connect Odoo with WooCommerce. Syntecho provides custom Odoo WooCommerce integration services to automate your workf Serving Raleigh, North Carolina.',
    type: 'website',
    url: 'https://www.syntecho.com/odoo-integration/woocommerce/raleigh',
  },
}

export default function OdooIntegrationWoocommerceRaleighPage() {
  return (
    <main>
      <OdooIntegrationPage config={odooIntegrationWoocommerceCityPages.raleigh} />
    </main>
  )
}
