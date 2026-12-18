import type { Metadata } from 'next'
import { OdooIntegrationPage } from '@/components/odoo-integration/odoo-integration-page'
import {
  odooIntegrationSmallBusinessFaqs,
  odooIntegrationSmallBusinessPageConfig,
} from '@/lib/odoo-integration-document-content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/odoo-integration/small-business',
  },
  title: 'Odoo Integration for Small Business in USA | Syntecho',
  description:
    'Custom Odoo integration services for small businesses. We connect Odoo ERP with your tools, automate workflows & streamline operations on a tight budget.',
  openGraph: {
    images: ogImage('Odoo Integration for Small Business in USA | Syntecho', '/odoo-integration/small-business'),
    title: 'Odoo Integration for Small Business in USA | Syntecho',
    description:
      'Custom Odoo integration services for small businesses. We connect Odoo ERP with your tools, automate workflows & streamline operations on a tight budget.',
    type: 'website',
    url: 'https://www.syntecho.com/odoo-integration/small-business',
  },
}

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: odooIntegrationSmallBusinessFaqs.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: faq.answer,
    },
  })),
}

export default function OdooIntegrationSmallBusinessPage() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <OdooIntegrationPage config={odooIntegrationSmallBusinessPageConfig} />
    </main>
  )
}
