import type { Metadata } from 'next'
import { OdooIntegrationPage } from '@/components/odoo-integration/odoo-integration-page'
import {
  odooIntegrationSlackFaqs,
  odooIntegrationSlackPageConfig,
} from '@/lib/odoo-integration-custom-2-document-content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/odoo-integration-slack',
  },
  title: 'Odoo Slack Integration Services in USA | Syntecho',
  description:
    'Custom Odoo and Slack integration for US businesses. We automate ERP notifications, approvals & team alerts directly in your Slack workspace.',
  openGraph: {
    images: ogImage('Odoo Slack Integration Services in USA | Syntecho', '/odoo-integration-slack'),
    title: 'Odoo Slack Integration Services in USA | Syntecho',
    description:
      'Custom Odoo and Slack integration for US businesses. We automate ERP notifications, approvals & team alerts directly in your Slack workspace.',
    type: 'website',
    url: 'https://www.syntecho.com/odoo-integration-slack',
  },
}

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: odooIntegrationSlackFaqs.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: faq.answer,
    },
  })),
}

export default function OdooIntegrationSlackPageRoute() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <OdooIntegrationPage config={odooIntegrationSlackPageConfig} />
    </main>
  )
}
