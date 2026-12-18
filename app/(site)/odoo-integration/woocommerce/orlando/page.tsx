import type { Metadata } from 'next'
import { OdooIntegrationPage } from '@/components/odoo-integration/odoo-integration-page'
import { odooIntegrationWoocommerceCityPages } from '@/lib/odoo-integration-custom-2-document-content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/odoo-integration/woocommerce/orlando',
  },
  title: 'Odoo WooCommerce Integration in Orlando | Syntecho',
  description: 'Seamlessly connect Odoo with WooCommerce. Syntecho provides custom Odoo WooCommerce integration services to automate your workflows an Serving Orlando, Florida.',
  keywords: 'odoo woocommerce integration in orlando, odoo woocommerce integration in orlando orlando, software development orlando',
  openGraph: {
    images: ogImage('Odoo WooCommerce Integration in Orlando | Syntecho', '/odoo-integration/woocommerce/orlando'),
    title: 'Odoo WooCommerce Integration in Orlando | Syntecho',
    description: 'Seamlessly connect Odoo with WooCommerce. Syntecho provides custom Odoo WooCommerce integration services to automate your workflows an Serving Orlando, Florida.',
    type: 'website',
    url: 'https://www.syntecho.com/odoo-integration/woocommerce/orlando',
  },
}

export default function OdooIntegrationWoocommerceOrlandoPage() {
  return (
    <main>
      <OdooIntegrationPage config={odooIntegrationWoocommerceCityPages.orlando} />
    </main>
  )
}
