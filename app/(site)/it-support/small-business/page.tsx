import type { Metadata } from 'next'
import { ITSupportPage } from '@/components/it-support/it-support-page'
import {
  itSupportSmallBusinessFaqs,
  itSupportSmallBusinessPageConfig,
} from '@/lib/it-support-document-content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/it-support/small-business',
  },
  title: 'IT Support for Small Business | Affordable IT Services Syntecho',
  description:
    'Reliable & affordable IT support services for small businesses. We provide tech support, help desk & IT management for small companies. Get a free quote.',
  openGraph: {
    images: ogImage('IT Support for Small Business | Affordable IT Services Syntecho', '/it-support/small-business'),
    title: 'IT Support for Small Business | Affordable IT Services Syntecho',
    description:
      'Reliable & affordable IT support services for small businesses. We provide tech support, help desk & IT management for small companies. Get a free quote.',
    type: 'website',
    url: 'https://www.syntecho.com/it-support/small-business',
  },
}

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: itSupportSmallBusinessFaqs.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: faq.answer,
    },
  })),
}

export default function ITSupportSmallBusinessPageRoute() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <ITSupportPage config={itSupportSmallBusinessPageConfig} />
    </main>
  )
}
