import type { Metadata } from 'next'
import { OdooIntegrationPage } from '@/components/odoo-integration/odoo-integration-page'
import { odooIntegrationWoocommerceCityPages } from '@/lib/odoo-integration-custom-2-document-content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/odoo-integration/woocommerce/tampa',
  },
  title: 'Odoo WooCommerce Integration in Tampa | Syntecho',
  description: 'Seamlessly connect Odoo with WooCommerce. Syntecho provides custom Odoo WooCommerce integration services to automate your workflows Serving Tampa, Florida.',
  keywords: 'odoo woocommerce integration in tampa, odoo woocommerce integration in tampa tampa, software development tampa',
  openGraph: {
    images: ogImage('Odoo WooCommerce Integration in Tampa | Syntecho', '/odoo-integration/woocommerce/tampa'),
    title: 'Odoo WooCommerce Integration in Tampa | Syntecho',
    description: 'Seamlessly connect Odoo with WooCommerce. Syntecho provides custom Odoo WooCommerce integration services to automate your workflows Serving Tampa, Florida.',
    type: 'website',
    url: 'https://www.syntecho.com/odoo-integration/woocommerce/tampa',
  },
}

export default function OdooIntegrationWoocommerceTampaPage() {
  return (
    <main>
      <OdooIntegrationPage config={odooIntegrationWoocommerceCityPages.tampa} />
    </main>
  )
}
