import type { Metadata } from 'next'
import { OdooIntegrationPage } from '@/components/odoo-integration/odoo-integration-page'
import {
  odooIntegrationWoocommerceFaqs,
  odooIntegrationWoocommercePageConfig,
} from '@/lib/odoo-integration-custom-document-content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/odoo-integration-woocommerce',
  },
  title: 'Odoo WooCommerce Integration Services in USA | Syntecho',
  description:
    'Custom Odoo and WooCommerce integration for US businesses. We automate order syncing, inventory management & customer data flow between platforms.',
  openGraph: {
    images: ogImage('Odoo WooCommerce Integration Services in USA | Syntecho', '/odoo-integration-woocommerce'),
    title: 'Odoo WooCommerce Integration Services in USA | Syntecho',
    description:
      'Custom Odoo and WooCommerce integration for US businesses. We automate order syncing, inventory management & customer data flow between platforms.',
    type: 'website',
    url: 'https://www.syntecho.com/odoo-integration-woocommerce',
  },
}

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: odooIntegrationWoocommerceFaqs.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: faq.answer,
    },
  })),
}

export default function OdooIntegrationWoocommercePageRoute() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <OdooIntegrationPage config={odooIntegrationWoocommercePageConfig} />
    </main>
  )
}
