import type { Metadata } from 'next'
import { ITOutsourcingPage } from '@/components/it-outsourcing/it-outsourcing-page'
import { itOutsourcingCityPages } from '@/lib/it-outsourcing-document-content'

import { ogImage } from '@/lib/og'
const faqs = itOutsourcingCityPages.chicago.faq.items

export const metadata: Metadata = {
  alternates: {
    canonical: '/it-outsourcing/chicago',
  },
  title: 'IT Outsourcing Company in Chicago | Syntecho',
  description:
    "Transform your IT operations with Syntecho's outsourcing services in Chicago. Partner with dedicated teams and managed IT support to drive business growth.",
  openGraph: {
    images: ogImage('IT Outsourcing Company in Chicago | Syntecho', '/it-outsourcing/chicago'),
    title: 'IT Outsourcing Company in Chicago | Syntecho',
    description:
      "Transform your IT operations with Syntecho's outsourcing services in Chicago. Partner with dedicated teams and managed IT support to drive business growth.",
    type: 'website',
    url: 'https://www.syntecho.com/it-outsourcing/chicago',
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

export default function ITOutsourcingChicagoPage() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <ITOutsourcingPage config={itOutsourcingCityPages.chicago} />
    </main>
  )
}
