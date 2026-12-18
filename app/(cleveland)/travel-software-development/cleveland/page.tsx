import type { Metadata } from 'next'
import { TravelSoftwareDevelopmentPage } from '@/components/travel-software-development/travel-software-development-page'
import { travelCityPages } from '@/lib/travel-software-development-document-content'

import { ogImage } from '@/lib/og'
const faqs = travelCityPages.cleveland.faq.items

export const metadata: Metadata = {
  alternates: {
    canonical: '/travel-software-development/cleveland',
  },
  title: 'Travel Software Development Company in Cleveland | Syntecho',
  description:
    'Syntecho specializes in custom travel software in Cleveland, helping hospitality businesses build scalable booking platforms and seamless digital experiences.',
  openGraph: {
    images: ogImage('Travel Software Development Company in Cleveland | Syntecho', '/travel-software-development/cleveland'),
    title: 'Travel Software Development Company in Cleveland | Syntecho',
    description:
      'Syntecho specializes in custom travel software in Cleveland, helping hospitality businesses build scalable booking platforms and seamless digital experiences.',
    type: 'website',
    url: 'https://www.syntecho.com/travel-software-development/cleveland',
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

export default function TravelSoftwareDevelopmentClevelandPage() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <TravelSoftwareDevelopmentPage config={travelCityPages.cleveland} />
    </main>
  )
}
