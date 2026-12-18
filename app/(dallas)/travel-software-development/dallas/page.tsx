import type { Metadata } from 'next'
import { TravelSoftwareDevelopmentPage } from '@/components/travel-software-development/travel-software-development-page'
import { travelCityPages } from '@/lib/travel-software-development-document-content'

import { ogImage } from '@/lib/og'
const faqs = travelCityPages.dallas.faq.items

export const metadata: Metadata = {
  alternates: {
    canonical: '/travel-software-development/dallas',
  },
  title: 'Travel Software Development Company in Dallas | Syntecho',
  description:
    'Syntecho specializes in custom travel software in Dallas, helping hospitality businesses build scalable booking platforms and seamless digital experiences.',
  openGraph: {
    images: ogImage('Travel Software Development Company in Dallas | Syntecho', '/travel-software-development/dallas'),
    title: 'Travel Software Development Company in Dallas | Syntecho',
    description:
      'Syntecho specializes in custom travel software in Dallas, helping hospitality businesses build scalable booking platforms and seamless digital experiences.',
    type: 'website',
    url: 'https://www.syntecho.com/travel-software-development/dallas',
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

export default function TravelSoftwareDevelopmentDallasPage() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <TravelSoftwareDevelopmentPage config={travelCityPages.dallas} />
    </main>
  )
}
