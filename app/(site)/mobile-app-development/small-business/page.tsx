import type { Metadata } from 'next'
import { MobileAppDevelopmentSmallBusinessPageClient } from './mobile-app-development-small-business-page-client'
import { mobileAppDevelopmentSmallBusinessFaqs } from './content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/mobile-app-development/small-business',
  },
  title: 'Mobile App Development for Small Business in USA | Syntecho',
  description:
    'Affordable custom mobile app development for small businesses. We build iOS & Android apps tailored to your budget, goals, and growth stage.',
  openGraph: {
    images: ogImage('Mobile App Development for Small Business in USA | Syntecho', '/mobile-app-development/small-business'),
    title: 'Mobile App Development for Small Business in USA | Syntecho',
    description:
      'Affordable custom mobile app development for small businesses. We build iOS & Android apps tailored to your budget, goals, and growth stage.',
    type: 'website',
    url: 'https://www.syntecho.com/mobile-app-development/small-business',
  },
}

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: mobileAppDevelopmentSmallBusinessFaqs.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: faq.answer,
    },
  })),
}

export default function MobileAppDevelopmentSmallBusinessPage() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <MobileAppDevelopmentSmallBusinessPageClient />
    </main>
  )
}
