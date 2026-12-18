import type { Metadata } from 'next'
import { MobileAppDevelopmentChicagoPageClient } from './mobile-app-development-chicago-page-client'
import { mobileAppDevelopmentChicagoFaqs } from './content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/mobile-app-development/chicago',
  },
  title: 'Mobile App Development Company in Chicago | Syntecho',
  description:
    'Partner with a leading mobile app development company in Chicago. We specialize in creating exceptional iOS and Android experiences that drive results.',
  keywords:
    'mobile app development Chicago, app development Chicago, iOS Android development Chicago',
  openGraph: {
    images: ogImage('Mobile App Development Company in Chicago | Syntecho', '/mobile-app-development/chicago'),
    title: 'Mobile App Development Company in Chicago | Syntecho',
    description:
      'Partner with a leading mobile app development company in Chicago. We specialize in creating exceptional iOS and Android experiences that drive results.',
    type: 'website',
    url: 'https://www.syntecho.com/mobile-app-development/chicago',
  },
}

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: mobileAppDevelopmentChicagoFaqs.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: faq.answer,
    },
  })),
}

export default function MobileAppDevelopmentChicagoPage() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <MobileAppDevelopmentChicagoPageClient />
    </main>
  )
}
