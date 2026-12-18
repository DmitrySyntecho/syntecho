import type { Metadata } from 'next'
import { ITOutsourcingPage } from '@/components/it-outsourcing/it-outsourcing-page'
import { itOutsourcingCityPages } from '@/lib/it-outsourcing-document-content'

import { ogImage } from '@/lib/og'
const faqs = itOutsourcingCityPages.houston.faq.items

export const metadata: Metadata = {
  alternates: {
    canonical: '/it-outsourcing/houston',
  },
  title: 'IT Outsourcing Company in Houston | Syntecho',
  description:
    "Transform your IT operations with Syntecho's outsourcing services in Houston. Partner with dedicated teams and managed IT support to drive business growth.",
  openGraph: {
    images: ogImage('IT Outsourcing Company in Houston | Syntecho', '/it-outsourcing/houston'),
    title: 'IT Outsourcing Company in Houston | Syntecho',
    description:
      "Transform your IT operations with Syntecho's outsourcing services in Houston. Partner with dedicated teams and managed IT support to drive business growth.",
    type: 'website',
    url: 'https://www.syntecho.com/it-outsourcing/houston',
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

export default function ITOutsourcingHoustonPage() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <ITOutsourcingPage config={itOutsourcingCityPages.houston} />
    </main>
  )
}
