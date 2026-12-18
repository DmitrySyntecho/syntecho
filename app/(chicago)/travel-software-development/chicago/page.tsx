import type { Metadata } from 'next'
import { TravelSoftwareDevelopmentPage } from '@/components/travel-software-development/travel-software-development-page'
import { travelCityPages } from '@/lib/travel-software-development-document-content'

import { ogImage } from '@/lib/og'
const faqs = travelCityPages.chicago.faq.items

export const metadata: Metadata = {
  alternates: {
    canonical: '/travel-software-development/chicago',
  },
  title: 'Travel Software Development Company in Chicago | Syntecho',
  description:
    'Syntecho specializes in custom travel software in Chicago, helping hospitality businesses build scalable booking platforms and seamless digital experiences.',
  openGraph: {
    images: ogImage('Travel Software Development Company in Chicago | Syntecho', '/travel-software-development/chicago'),
    title: 'Travel Software Development Company in Chicago | Syntecho',
    description:
      'Syntecho specializes in custom travel software in Chicago, helping hospitality businesses build scalable booking platforms and seamless digital experiences.',
    type: 'website',
    url: 'https://www.syntecho.com/travel-software-development/chicago',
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

export default function TravelSoftwareDevelopmentChicagoPage() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <TravelSoftwareDevelopmentPage config={travelCityPages.chicago} />
    </main>
  )
}
