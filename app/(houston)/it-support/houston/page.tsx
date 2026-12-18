import type { Metadata } from 'next'
import { ITSupportPage } from '@/components/it-support/it-support-page'
import { itSupportCityFaqs, itSupportCityPages } from '@/lib/it-support-document-content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/it-support/houston',
  },
  title: 'IT Support in Houston, TX | IT Services & Help Desk Syntecho',
  description:
    'Reliable IT support services in Houston, Texas. We offer remote & on-site technical support for businesses. Contact our IT team for a free consultation.',
  openGraph: {
    images: ogImage('IT Support in Houston, TX | IT Services & Help Desk Syntecho', '/it-support/houston'),
    title: 'IT Support in Houston, TX | IT Services & Help Desk Syntecho',
    description:
      'Reliable IT support services in Houston, Texas. We offer remote & on-site technical support for businesses. Contact our IT team for a free consultation.',
    type: 'website',
    url: 'https://www.syntecho.com/it-support/houston',
  },
}

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: itSupportCityFaqs.houston.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: faq.answer,
    },
  })),
}

export default function ITSupportHoustonPageRoute() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <ITSupportPage config={itSupportCityPages.houston} />
    </main>
  )
}
