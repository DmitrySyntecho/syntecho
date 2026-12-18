import type { Metadata } from 'next'
import { ERPSoftwareDevelopmentPage } from '@/components/erp-software-development/erp-software-development-page'
import { erpCityPages } from '@/lib/erp-software-development-document-content'

import { ogImage } from '@/lib/og'
const faqs = erpCityPages['new-york'].faq.items

export const metadata: Metadata = {
  alternates: {
    canonical: '/erp-software-development/new-york',
  },
  title: 'ERP Software Development Services in New York | Syntecho',
  description:
    "Transform your operations with Syntecho's custom ERP solutions in New York, unifying business workflows to drive efficiency, visibility, and long-term growth.",
  openGraph: {
    images: ogImage('ERP Software Development Services in New York | Syntecho', '/erp-software-development/new-york'),
    title: 'ERP Software Development Services in New York | Syntecho',
    description:
      "Transform your operations with Syntecho's custom ERP solutions in New York, unifying business workflows to drive efficiency, visibility, and long-term growth.",
    type: 'website',
    url: 'https://www.syntecho.com/erp-software-development/new-york',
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

export default function ERPSoftwareDevelopmentNewYorkPage() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <ERPSoftwareDevelopmentPage config={erpCityPages['new-york']} />
    </main>
  )
}
