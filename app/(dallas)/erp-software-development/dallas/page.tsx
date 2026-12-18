import type { Metadata } from 'next'
import { ERPSoftwareDevelopmentPage } from '@/components/erp-software-development/erp-software-development-page'
import { erpCityPages } from '@/lib/erp-software-development-document-content'

import { ogImage } from '@/lib/og'
const faqs = erpCityPages.dallas.faq.items

export const metadata: Metadata = {
  alternates: {
    canonical: '/erp-software-development/dallas',
  },
  title: 'ERP Software Development Services in Dallas| Syntecho',
  description:
    "Transform your operations with Syntecho's custom ERP solutions in Dallas, unifying business workflows to drive efficiency, visibility, and long-term growth.",
  openGraph: {
    images: ogImage('ERP Software Development Services in Dallas| Syntecho', '/erp-software-development/dallas'),
    title: 'ERP Software Development Services in Dallas| Syntecho',
    description:
      "Transform your operations with Syntecho's custom ERP solutions in Dallas, unifying business workflows to drive efficiency, visibility, and long-term growth.",
    type: 'website',
    url: 'https://www.syntecho.com/erp-software-development/dallas',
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

export default function ERPSoftwareDevelopmentDallasPage() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <ERPSoftwareDevelopmentPage config={erpCityPages.dallas} />
    </main>
  )
}
