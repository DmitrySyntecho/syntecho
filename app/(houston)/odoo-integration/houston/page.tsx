import type { Metadata } from 'next'
import { OdooIntegrationPage } from '@/components/odoo-integration/odoo-integration-page'
import { odooIntegrationCityPages } from '@/lib/odoo-integration-document-content'

import { ogImage } from '@/lib/og'
const faqs = odooIntegrationCityPages.houston.faq.items

export const metadata: Metadata = {
  alternates: {
    canonical: '/odoo-integration/houston',
  },
  title: 'Odoo Integration Services in Houston | Syntecho',
  description:
    "Syntecho specializes in Odoo integration services in Houston, connecting your business systems for streamlined workflows and unified data management.",
  openGraph: {
    images: ogImage('Odoo Integration Services in Houston | Syntecho', '/odoo-integration/houston'),
    title: 'Odoo Integration Services in Houston | Syntecho',
    description:
      "Syntecho specializes in Odoo integration services in Houston, connecting your business systems for streamlined workflows and unified data management.",
    type: 'website',
    url: 'https://www.syntecho.com/odoo-integration/houston',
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

export default function OdooIntegrationHoustonPage() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <OdooIntegrationPage config={odooIntegrationCityPages.houston} />
    </main>
  )
}
