import type { Metadata } from 'next'
import { MobileAppDevelopmentHoustonPageClient } from './mobile-app-development-houston-page-client'
import { mobileAppDevelopmentHoustonFaqs } from './content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/mobile-app-development/houston',
  },
  title: 'Mobile App Development Company in Houston | Syntecho',
  description:
    'Partner with a leading mobile app development company in Houston. We specialize in creating exceptional iOS and Android experiences that drive results.',
  keywords: 'mobile app development Houston, app development Houston, iOS Android development Houston',
  openGraph: {
    images: ogImage('Mobile App Development Company in Houston | Syntecho', '/mobile-app-development/houston'),
    title: 'Mobile App Development Company in Houston | Syntecho',
    description:
      'Partner with a leading mobile app development company in Houston. We specialize in creating exceptional iOS and Android experiences that drive results.',
    type: 'website',
    url: 'https://www.syntecho.com/mobile-app-development/houston',
  },
}

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: mobileAppDevelopmentHoustonFaqs.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: faq.answer,
    },
  })),
}

export default function MobileAppDevelopmentHoustonPage() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <MobileAppDevelopmentHoustonPageClient />
    </main>
  )
}
