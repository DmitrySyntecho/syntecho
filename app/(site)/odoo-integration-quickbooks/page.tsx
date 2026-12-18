import type { Metadata } from 'next'
import { OdooIntegrationPage } from '@/components/odoo-integration/odoo-integration-page'
import {
  odooIntegrationQuickbooksFaqs,
  odooIntegrationQuickbooksPageConfig,
} from '@/lib/odoo-integration-custom-document-content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/odoo-integration-quickbooks',
  },
  title: 'Odoo QuickBooks Integration Services in USA | Syntecho',
  description:
    'Custom Odoo and QuickBooks integration for US businesses. We sync financial data, automate accounting workflows & eliminate manual data entry between systems.',
  openGraph: {
    images: ogImage('Odoo QuickBooks Integration Services in USA | Syntecho', '/odoo-integration-quickbooks'),
    title: 'Odoo QuickBooks Integration Services in USA | Syntecho',
    description:
      'Custom Odoo and QuickBooks integration for US businesses. We sync financial data, automate accounting workflows & eliminate manual data entry between systems.',
    type: 'website',
    url: 'https://www.syntecho.com/odoo-integration-quickbooks',
  },
}

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: odooIntegrationQuickbooksFaqs.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: faq.answer,
    },
  })),
}

export default function OdooIntegrationQuickbooksPageRoute() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <OdooIntegrationPage config={odooIntegrationQuickbooksPageConfig} />
    </main>
  )
}
