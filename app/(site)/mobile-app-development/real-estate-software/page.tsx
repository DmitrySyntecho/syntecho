import type { Metadata } from 'next'
import { MobileAppDevelopmentRealEstatePageClient } from './mobile-app-development-real-estate-page-client'
import { mobileAppDevelopmentRealEstateFaqs } from './content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/mobile-app-development/real-estate-software',
  },
  title: 'Real Estate Mobile App Development Company in USA | Syntecho',
  description:
    'Custom real estate mobile app development services. We build property search apps, agent platforms & MLS integrations for real estate businesses.',
  openGraph: {
    images: ogImage('Real Estate Mobile App Development Company in USA | Syntecho', '/mobile-app-development/real-estate-software'),
    title: 'Real Estate Mobile App Development Company in USA | Syntecho',
    description:
      'Custom real estate mobile app development services. We build property search apps, agent platforms & MLS integrations for real estate businesses.',
    type: 'website',
    url: 'https://www.syntecho.com/mobile-app-development/real-estate-software',
  },
}

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: mobileAppDevelopmentRealEstateFaqs.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: faq.answer,
    },
  })),
}

export default function MobileAppDevelopmentRealEstatePage() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <MobileAppDevelopmentRealEstatePageClient />
    </main>
  )
}
