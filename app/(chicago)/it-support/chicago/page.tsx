import type { Metadata } from 'next'
import { ITSupportPage } from '@/components/it-support/it-support-page'
import { itSupportCityFaqs, itSupportCityPages } from '@/lib/it-support-document-content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/it-support/chicago',
  },
  title: 'IT Support in Chicago, IL | IT Company & Services Syntecho',
  description:
    'Expert IT support services in Chicago, Illinois. We offer remote & on-site technical support for businesses of all sizes. Get a free consultation today.',
  openGraph: {
    images: ogImage('IT Support in Chicago, IL | IT Company & Services Syntecho', '/it-support/chicago'),
    title: 'IT Support in Chicago, IL | IT Company & Services Syntecho',
    description:
      'Expert IT support services in Chicago, Illinois. We offer remote & on-site technical support for businesses of all sizes. Get a free consultation today.',
    type: 'website',
    url: 'https://www.syntecho.com/it-support/chicago',
  },
}

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: itSupportCityFaqs.chicago.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: faq.answer,
    },
  })),
}

export default function ITSupportChicagoPageRoute() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <ITSupportPage config={itSupportCityPages.chicago} />
    </main>
  )
}
