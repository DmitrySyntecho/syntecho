import type { Metadata } from 'next'
import { MobileAppDevelopmentNewYorkPageClient } from './mobile-app-development-new-york-page-client'
import { mobileAppDevelopmentNewYorkFaqs } from './content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/mobile-app-development/new-york',
  },
  title: 'Mobile App Development Company in New York | Syntecho',
  description:
    'Partner with a leading mobile app development company in New York. We specialize in creating exceptional iOS and Android experiences that drive results.',
  keywords:
    'mobile app development New York, app development NYC, iOS Android development New York',
  openGraph: {
    images: ogImage('Mobile App Development Company in New York | Syntecho', '/mobile-app-development/new-york'),
    title: 'Mobile App Development Company in New York | Syntecho',
    description:
      'Partner with a leading mobile app development company in New York. We specialize in creating exceptional iOS and Android experiences that drive results.',
    type: 'website',
    url: 'https://www.syntecho.com/mobile-app-development/new-york',
  },
}

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: mobileAppDevelopmentNewYorkFaqs.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: faq.answer,
    },
  })),
}

export default function MobileAppDevelopmentNewYorkPage() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <MobileAppDevelopmentNewYorkPageClient />
    </main>
  )
}
