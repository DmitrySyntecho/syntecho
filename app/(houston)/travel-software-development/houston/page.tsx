import type { Metadata } from 'next'
import { TravelSoftwareDevelopmentPage } from '@/components/travel-software-development/travel-software-development-page'
import { travelCityPages } from '@/lib/travel-software-development-document-content'

import { ogImage } from '@/lib/og'
const faqs = travelCityPages.houston.faq.items

export const metadata: Metadata = {
  alternates: {
    canonical: '/travel-software-development/houston',
  },
  title: 'Travel Software Development Company in Houston | Syntecho',
  description:
    'Syntecho specializes in custom travel software in Houston, helping hospitality businesses build scalable booking platforms and seamless digital experiences.',
  openGraph: {
    images: ogImage('Travel Software Development Company in Houston | Syntecho', '/travel-software-development/houston'),
    title: 'Travel Software Development Company in Houston | Syntecho',
    description:
      'Syntecho specializes in custom travel software in Houston, helping hospitality businesses build scalable booking platforms and seamless digital experiences.',
    type: 'website',
    url: 'https://www.syntecho.com/travel-software-development/houston',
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

export default function TravelSoftwareDevelopmentHoustonPage() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <TravelSoftwareDevelopmentPage config={travelCityPages.houston} />
    </main>
  )
}
