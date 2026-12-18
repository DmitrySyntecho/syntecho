import type { Metadata } from 'next'
import { ITSupportPage } from '@/components/it-support/it-support-page'
import { itSupportMainFaqs, itSupportMainPageConfig } from '@/lib/it-support-document-content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/it-support',
  },
  title: 'IT Support Company in USA | Professional IT Services Syntecho',
  description:
    'Looking for reliable IT support in the USA? We provide remote & on-site IT support services for businesses of all sizes. Contact us for a free consultation.',
  openGraph: {
    images: ogImage('IT Support Company in USA | Professional IT Services Syntecho', '/it-support'),
    title: 'IT Support Company in USA | Professional IT Services Syntecho',
    description:
      'Looking for reliable IT support in the USA? We provide remote & on-site IT support services for businesses of all sizes. Contact us for a free consultation.',
    type: 'website',
    url: 'https://www.syntecho.com/it-support',
  },
}

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: itSupportMainFaqs.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: faq.answer,
    },
  })),
}

export default function ITSupportPageRoute() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <ITSupportPage config={itSupportMainPageConfig} />
    </main>
  )
}
