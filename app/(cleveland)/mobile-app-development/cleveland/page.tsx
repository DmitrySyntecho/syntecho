import type { Metadata } from 'next'
import { MobileAppDevelopmentClevelandPageClient } from './mobile-app-development-cleveland-page-client'
import { mobileAppDevelopmentClevelandFaqs } from './content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/mobile-app-development/cleveland',
  },
  title: 'Mobile App Development Company in Cleveland| Syntecho',
  description:
    'Partner with a leading mobile app development company in Cleveland. We specialize in creating exceptional iOS and Android experiences that drive results.',
  openGraph: {
    images: ogImage('Mobile App Development Company in Cleveland| Syntecho', '/mobile-app-development/cleveland'),
    title: 'Mobile App Development Company in Cleveland| Syntecho',
    description:
      'Partner with a leading mobile app development company in Cleveland. We specialize in creating exceptional iOS and Android experiences that drive results.',
    type: 'website',
    url: 'https://www.syntecho.com/mobile-app-development/cleveland',
  },
}

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: mobileAppDevelopmentClevelandFaqs.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: faq.answer,
    },
  })),
}

export default function MobileAppDevelopmentClevelandPage() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <MobileAppDevelopmentClevelandPageClient />
    </main>
  )
}
