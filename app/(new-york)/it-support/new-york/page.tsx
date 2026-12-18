import type { Metadata } from 'next'
import { ITSupportPage } from '@/components/it-support/it-support-page'
import { itSupportCityFaqs, itSupportCityPages } from '@/lib/it-support-document-content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/it-support/new-york',
  },
  title: 'IT Support in NYC | New York IT Company & Services Syntecho',
  description:
    'Professional IT support services in New York City. Remote & on-site technical support for NYC businesses. Contact our IT experts for a free quote.',
  openGraph: {
    images: ogImage('IT Support in NYC | New York IT Company & Services Syntecho', '/it-support/new-york'),
    title: 'IT Support in NYC | New York IT Company & Services Syntecho',
    description:
      'Professional IT support services in New York City. Remote & on-site technical support for NYC businesses. Contact our IT experts for a free quote.',
    type: 'website',
    url: 'https://www.syntecho.com/it-support/new-york',
  },
}

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: itSupportCityFaqs['new-york'].map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: faq.answer,
    },
  })),
}

export default function ITSupportNewYorkPageRoute() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <ITSupportPage config={itSupportCityPages['new-york']} />
    </main>
  )
}
