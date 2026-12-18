import type { Metadata } from 'next'
import { OdooIntegrationPage } from '@/components/odoo-integration/odoo-integration-page'
import {
  odooIntegrationSapFaqs,
  odooIntegrationSapPageConfig,
} from '@/lib/odoo-integration-custom-2-document-content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/odoo-integration-sap',
  },
  title: 'Odoo SAP Integration Services in USA | Syntecho',
  description:
    'Custom Odoo and SAP integration for US enterprises. We build bidirectional data sync, migrate from SAP to Odoo & connect both systems for seamless workflows.',
  openGraph: {
    images: ogImage('Odoo SAP Integration Services in USA | Syntecho', '/odoo-integration-sap'),
    title: 'Odoo SAP Integration Services in USA | Syntecho',
    description:
      'Custom Odoo and SAP integration for US enterprises. We build bidirectional data sync, migrate from SAP to Odoo & connect both systems for seamless workflows.',
    type: 'website',
    url: 'https://www.syntecho.com/odoo-integration-sap',
  },
}

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: odooIntegrationSapFaqs.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: faq.answer,
    },
  })),
}

export default function OdooIntegrationSapPageRoute() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <OdooIntegrationPage config={odooIntegrationSapPageConfig} />
    </main>
  )
}
