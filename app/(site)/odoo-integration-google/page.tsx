import type { Metadata } from 'next'
import { OdooIntegrationPage } from '@/components/odoo-integration/odoo-integration-page'
import {
  odooIntegrationGoogleFaqs,
  odooIntegrationGooglePageConfig,
} from '@/lib/odoo-integration-custom-2-document-content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/odoo-integration-google',
  },
  title: 'Odoo Google Workspace Integration in USA | Syntecho',
  description:
    'Custom Odoo and Google Workspace integration for US businesses. We sync Calendar, Drive, Gmail & Sheets with Odoo ERP for unified team operations.',
  openGraph: {
    images: ogImage('Odoo Google Workspace Integration in USA | Syntecho', '/odoo-integration-google'),
    title: 'Odoo Google Workspace Integration in USA | Syntecho',
    description:
      'Custom Odoo and Google Workspace integration for US businesses. We sync Calendar, Drive, Gmail & Sheets with Odoo ERP for unified team operations.',
    type: 'website',
    url: 'https://www.syntecho.com/odoo-integration-google',
  },
}

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: odooIntegrationGoogleFaqs.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: faq.answer,
    },
  })),
}

export default function OdooIntegrationGooglePageRoute() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <OdooIntegrationPage config={odooIntegrationGooglePageConfig} />
    </main>
  )
}
