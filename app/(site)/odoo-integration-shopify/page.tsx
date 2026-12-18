import type { Metadata } from 'next'
import { OdooIntegrationPage } from '@/components/odoo-integration/odoo-integration-page'
import {
  odooIntegrationShopifyFaqs,
  odooIntegrationShopifyPageConfig,
} from '@/lib/odoo-integration-custom-document-content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/odoo-integration-shopify',
  },
  title: 'Odoo Shopify Integration Services in USA | Syntecho',
  description:
    'Custom Odoo and Shopify integration in the USA. We sync your eCommerce store with Odoo ERP to automate orders, inventory & customer data seamlessly.',
  openGraph: {
    images: ogImage('Odoo Shopify Integration Services in USA | Syntecho', '/odoo-integration-shopify'),
    title: 'Odoo Shopify Integration Services in USA | Syntecho',
    description:
      'Custom Odoo and Shopify integration in the USA. We sync your eCommerce store with Odoo ERP to automate orders, inventory & customer data seamlessly.',
    type: 'website',
    url: 'https://www.syntecho.com/odoo-integration-shopify',
  },
}

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: odooIntegrationShopifyFaqs.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: faq.answer,
    },
  })),
}

export default function OdooIntegrationShopifyPageRoute() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <OdooIntegrationPage config={odooIntegrationShopifyPageConfig} />
    </main>
  )
}
