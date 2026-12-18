import type { Metadata } from 'next'
import { OdooIntegrationPage } from '@/components/odoo-integration/odoo-integration-page'
import { odooIntegrationCityPages } from '@/lib/odoo-integration-document-content'

import { ogImage } from '@/lib/og'
const faqs = odooIntegrationCityPages['new-york'].faq.items

export const metadata: Metadata = {
  alternates: {
    canonical: '/odoo-integration/new-york',
  },
  title: 'Odoo Integration Services in New York | Syntecho',
  description:
    "Syntecho specializes in Odoo integration services in New York, connecting your business systems for streamlined workflows and unified data management.",
  openGraph: {
    images: ogImage('Odoo Integration Services in New York | Syntecho', '/odoo-integration/new-york'),
    title: 'Odoo Integration Services in New York | Syntecho',
    description:
      "Syntecho specializes in Odoo integration services in New York, connecting your business systems for streamlined workflows and unified data management.",
    type: 'website',
    url: 'https://www.syntecho.com/odoo-integration/new-york',
  },
}

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: faq.answer,
    },
  })),
}

export default function OdooIntegrationNewYorkPage() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <OdooIntegrationPage config={odooIntegrationCityPages['new-york']} />
    </main>
  )
}
