import type { Metadata } from 'next'
import { TravelSoftwareDevelopmentPage } from '@/components/travel-software-development/travel-software-development-page'
import { travelCityPages } from '@/lib/travel-software-development-document-content'

import { ogImage } from '@/lib/og'
const faqs = travelCityPages['new-york'].faq.items

export const metadata: Metadata = {
  alternates: {
    canonical: '/travel-software-development/new-york',
  },
  title: 'Travel Software Development Company in New York | Syntecho',
  description:
    'Syntecho specializes in custom travel software in New York, helping hospitality businesses build scalable booking platforms and seamless digital experiences.',
  openGraph: {
    images: ogImage('Travel Software Development Company in New York | Syntecho', '/travel-software-development/new-york'),
    title: 'Travel Software Development Company in New York | Syntecho',
    description:
      'Syntecho specializes in custom travel software in New York, helping hospitality businesses build scalable booking platforms and seamless digital experiences.',
    type: 'website',
    url: 'https://www.syntecho.com/travel-software-development/new-york',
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

export default function TravelSoftwareDevelopmentNewYorkPage() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <TravelSoftwareDevelopmentPage config={travelCityPages['new-york']} />
    </main>
  )
}
