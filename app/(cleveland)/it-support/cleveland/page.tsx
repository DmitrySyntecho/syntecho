import type { Metadata } from 'next'
import { ITSupportPage } from '@/components/it-support/it-support-page'
import { itSupportCityFaqs, itSupportCityPages } from '@/lib/it-support-document-content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/it-support/cleveland',
  },
  title: 'IT Support in Cleveland, OH | IT Company & Services Syntecho',
  description:
    'Looking for IT support in Cleveland, Ohio? We provide professional IT services, consulting & help desk support for local businesses. Get started today.',
  openGraph: {
    images: ogImage('IT Support in Cleveland, OH | IT Company & Services Syntecho', '/it-support/cleveland'),
    title: 'IT Support in Cleveland, OH | IT Company & Services Syntecho',
    description:
      'Looking for IT support in Cleveland, Ohio? We provide professional IT services, consulting & help desk support for local businesses. Get started today.',
    type: 'website',
    url: 'https://www.syntecho.com/it-support/cleveland',
  },
}

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: itSupportCityFaqs.cleveland.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: faq.answer,
    },
  })),
}

export default function ITSupportClevelandPageRoute() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <ITSupportPage config={itSupportCityPages.cleveland} />
    </main>
  )
}
