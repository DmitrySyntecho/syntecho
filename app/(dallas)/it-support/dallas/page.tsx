import type { Metadata } from 'next'
import { ITSupportPage } from '@/components/it-support/it-support-page'
import { itSupportCityFaqs, itSupportCityPages } from '@/lib/it-support-document-content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/it-support/dallas',
  },
  title: 'IT Support in Dallas, TX | Local IT Company & Services Syntecho',
  description:
    'Professional IT support services in Dallas, TX. Remote & on-site technical support for small and mid-sized businesses. Get expert help today.',
  openGraph: {
    images: ogImage('IT Support in Dallas, TX | Local IT Company & Services Syntecho', '/it-support/dallas'),
    title: 'IT Support in Dallas, TX | Local IT Company & Services Syntecho',
    description:
      'Professional IT support services in Dallas, TX. Remote & on-site technical support for small and mid-sized businesses. Get expert help today.',
    type: 'website',
    url: 'https://www.syntecho.com/it-support/dallas',
  },
}

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: itSupportCityFaqs.dallas.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: faq.answer,
    },
  })),
}

export default function ITSupportDallasPageRoute() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <ITSupportPage config={itSupportCityPages.dallas} />
    </main>
  )
}
