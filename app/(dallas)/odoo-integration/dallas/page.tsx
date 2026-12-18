import type { Metadata } from 'next'
import { OdooIntegrationPage } from '@/components/odoo-integration/odoo-integration-page'
import { odooIntegrationCityPages } from '@/lib/odoo-integration-document-content'

import { ogImage } from '@/lib/og'
const faqs = odooIntegrationCityPages.dallas.faq.items

export const metadata: Metadata = {
  alternates: {
    canonical: '/odoo-integration/dallas',
  },
  title: 'Odoo Integration Services in Dallas | Syntecho',
  description:
    "Syntecho specializes in Odoo integration services in Dallas, connecting your business systems for streamlined workflows and unified data management.",
  openGraph: {
    images: ogImage('Odoo Integration Services in Dallas | Syntecho', '/odoo-integration/dallas'),
    title: 'Odoo Integration Services in Dallas | Syntecho',
    description:
      "Syntecho specializes in Odoo integration services in Dallas, connecting your business systems for streamlined workflows and unified data management.",
    type: 'website',
    url: 'https://www.syntecho.com/odoo-integration/dallas',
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

export default function OdooIntegrationDallasPage() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <OdooIntegrationPage config={odooIntegrationCityPages.dallas} />
    </main>
  )
}
