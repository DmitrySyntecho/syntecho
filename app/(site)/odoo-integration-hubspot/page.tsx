import type { Metadata } from 'next'
import { OdooIntegrationPage } from '@/components/odoo-integration/odoo-integration-page'
import {
  odooIntegrationHubspotFaqs,
  odooIntegrationHubspotPageConfig,
} from '@/lib/odoo-integration-custom-document-content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/odoo-integration-hubspot',
  },
  title: 'Odoo HubSpot Integration Services in USA | Syntecho',
  description:
    'Custom Odoo and HubSpot integration for US businesses. We sync CRM data, automate marketing workflows & unify your sales pipeline with Odoo ERP.',
  openGraph: {
    images: ogImage('Odoo HubSpot Integration Services in USA | Syntecho', '/odoo-integration-hubspot'),
    title: 'Odoo HubSpot Integration Services in USA | Syntecho',
    description:
      'Custom Odoo and HubSpot integration for US businesses. We sync CRM data, automate marketing workflows & unify your sales pipeline with Odoo ERP.',
    type: 'website',
    url: 'https://www.syntecho.com/odoo-integration-hubspot',
  },
}

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: odooIntegrationHubspotFaqs.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: faq.answer,
    },
  })),
}

export default function OdooIntegrationHubspotPageRoute() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <OdooIntegrationPage config={odooIntegrationHubspotPageConfig} />
    </main>
  )
}
