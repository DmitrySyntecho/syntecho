import type { Metadata } from 'next'
import { OdooIntegrationPage } from '@/components/odoo-integration/odoo-integration-page'
import {
  odooIntegrationMagentoFaqs,
  odooIntegrationMagentoPageConfig,
} from '@/lib/odoo-integration-custom-document-content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/odoo-integration-magento',
  },
  title: 'Odoo Magento Integration Services in USA | Syntecho',
  description:
    'Custom Odoo and Magento integration for US businesses. We connect your eCommerce store with Odoo ERP to sync orders, inventory & product catalogs.',
  openGraph: {
    images: ogImage('Odoo Magento Integration Services in USA | Syntecho', '/odoo-integration-magento'),
    title: 'Odoo Magento Integration Services in USA | Syntecho',
    description:
      'Custom Odoo and Magento integration for US businesses. We connect your eCommerce store with Odoo ERP to sync orders, inventory & product catalogs.',
    type: 'website',
    url: 'https://www.syntecho.com/odoo-integration-magento',
  },
}

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: odooIntegrationMagentoFaqs.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: faq.answer,
    },
  })),
}

export default function OdooIntegrationMagentoPageRoute() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <OdooIntegrationPage config={odooIntegrationMagentoPageConfig} />
    </main>
  )
}
