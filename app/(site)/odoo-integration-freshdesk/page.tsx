import type { Metadata } from 'next'
import { OdooIntegrationPage } from '@/components/odoo-integration/odoo-integration-page'
import {
  odooIntegrationFreshdeskFaqs,
  odooIntegrationFreshdeskPageConfig,
} from '@/lib/odoo-integration-custom-2-document-content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/odoo-integration-freshdesk',
  },
  title: 'Odoo Freshdesk Integration Services in USA | Syntecho',
  description:
    'Custom Odoo and Freshdesk integration for US businesses. We sync support tickets with Odoo CRM to streamline your helpdesk and sales workflows.',
  openGraph: {
    images: ogImage('Odoo Freshdesk Integration Services in USA | Syntecho', '/odoo-integration-freshdesk'),
    title: 'Odoo Freshdesk Integration Services in USA | Syntecho',
    description:
      'Custom Odoo and Freshdesk integration for US businesses. We sync support tickets with Odoo CRM to streamline your helpdesk and sales workflows.',
    type: 'website',
    url: 'https://www.syntecho.com/odoo-integration-freshdesk',
  },
}

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: odooIntegrationFreshdeskFaqs.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: faq.answer,
    },
  })),
}

export default function OdooIntegrationFreshdeskPageRoute() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <OdooIntegrationPage config={odooIntegrationFreshdeskPageConfig} />
    </main>
  )
}
