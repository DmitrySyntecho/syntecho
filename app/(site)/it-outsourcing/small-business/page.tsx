import type { Metadata } from 'next'
import { ITOutsourcingPage } from '@/components/it-outsourcing/it-outsourcing-page'
import {
  itOutsourcingSmallBusinessFaqs,
  itOutsourcingSmallBusinessPageConfig,
} from '@/lib/it-outsourcing-document-content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/it-outsourcing/small-business',
  },
  title: 'IT Outsourcing for Small Business in USA | Syntecho',
  description:
    'Flexible IT outsourcing for small businesses. We provide dedicated tech teams and managed IT services tailored to your budget and business goals.',
  openGraph: {
    images: ogImage('IT Outsourcing for Small Business in USA | Syntecho', '/it-outsourcing/small-business'),
    title: 'IT Outsourcing for Small Business in USA | Syntecho',
    description:
      'Flexible IT outsourcing for small businesses. We provide dedicated tech teams and managed IT services tailored to your budget and business goals.',
    type: 'website',
    url: 'https://www.syntecho.com/it-outsourcing/small-business',
  },
}

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: itOutsourcingSmallBusinessFaqs.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: faq.answer,
    },
  })),
}

export default function ITOutsourcingSmallBusinessPage() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <ITOutsourcingPage config={itOutsourcingSmallBusinessPageConfig} />
    </main>
  )
}
