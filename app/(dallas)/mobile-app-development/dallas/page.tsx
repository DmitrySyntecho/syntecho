import type { Metadata } from 'next'
import { MobileAppDevelopmentDallasPageClient } from './mobile-app-development-dallas-page-client'
import { mobileAppDevelopmentDallasFaqs } from './content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/mobile-app-development/dallas',
  },
  title: 'Mobile App Development Company in Dallas| Syntecho',
  description:
    'Partner with a leading mobile app development company in Dallas. We specialize in creating exceptional iOS and Android experiences that drive results.',
  openGraph: {
    images: ogImage('Mobile App Development Company in Dallas| Syntecho', '/mobile-app-development/dallas'),
    title: 'Mobile App Development Company in Dallas| Syntecho',
    description:
      'Partner with a leading mobile app development company in Dallas. We specialize in creating exceptional iOS and Android experiences that drive results.',
    type: 'website',
    url: 'https://www.syntecho.com/mobile-app-development/dallas',
  },
}

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: mobileAppDevelopmentDallasFaqs.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: faq.answer,
    },
  })),
}

export default function MobileAppDevelopmentDallasPage() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <MobileAppDevelopmentDallasPageClient />
    </main>
  )
}
