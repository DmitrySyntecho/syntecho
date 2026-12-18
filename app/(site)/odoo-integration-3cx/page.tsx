import type { Metadata } from 'next'
import { OdooIntegrationPage } from '@/components/odoo-integration/odoo-integration-page'
import {
  odooIntegration3cxFaqs,
  odooIntegration3cxPageConfig,
} from '@/lib/odoo-integration-custom-2-document-content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/odoo-integration-3cx',
  },
  title: 'Odoo 3CX Integration Services in USA | Syntecho',
  description:
    'Custom Odoo and 3CX integration for US businesses. We connect your phone system with Odoo CRM to log calls, track interactions & automate follow-ups.',
  openGraph: {
    images: ogImage('Odoo 3CX Integration Services in USA | Syntecho', '/odoo-integration-3cx'),
    title: 'Odoo 3CX Integration Services in USA | Syntecho',
    description:
      'Custom Odoo and 3CX integration for US businesses. We connect your phone system with Odoo CRM to log calls, track interactions & automate follow-ups.',
    type: 'website',
    url: 'https://www.syntecho.com/odoo-integration-3cx',
  },
}

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: odooIntegration3cxFaqs.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: faq.answer,
    },
  })),
}

export default function OdooIntegration3cxPageRoute() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <OdooIntegrationPage config={odooIntegration3cxPageConfig} />
    </main>
  )
}
