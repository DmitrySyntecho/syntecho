import type { Metadata } from 'next'
import { OffshoreSoftwareDevelopmentPage } from '@/components/offshore-software-development/offshore-software-development-page'
import { offshoreCityPages, offshoreHoustonFaqs } from '@/lib/offshore-software-development-document-content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/offshore-software-development/houston',
  },
  title: 'Offshore Software Development Company in Houston | Syntecho',
  description:
    'Discover a trusted offshore software development company in Houston, delivering scalable solutions with expert engineering talent and seamless collaboration.',
  openGraph: {
    images: ogImage('Offshore Software Development Company in Houston | Syntecho', '/offshore-software-development/houston'),
    title: 'Offshore Software Development Company in Houston | Syntecho',
    description:
      'Discover a trusted offshore software development company in Houston, delivering scalable solutions with expert engineering talent and seamless collaboration.',
    type: 'website',
    url: 'https://www.syntecho.com/offshore-software-development/houston',
  },
}

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: offshoreHoustonFaqs.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: faq.answer,
    },
  })),
}

export default function OffshoreSoftwareDevelopmentHoustonPage() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <OffshoreSoftwareDevelopmentPage config={offshoreCityPages.houston} />
    </main>
  )
}
