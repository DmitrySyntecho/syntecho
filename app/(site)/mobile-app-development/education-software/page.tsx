import type { Metadata } from 'next'
import { MobileAppDevelopmentEducationPageClient } from './mobile-app-development-education-page-client'
import { mobileAppDevelopmentEducationFaqs } from './content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/mobile-app-development/education-software',
  },
  title: 'eLearning Mobile App Development Company in USA | Syntecho',
  description:
    'Custom e-learning mobile app development for educational institutions. We build interactive learning platforms, student portals & LMS integrations.',
  openGraph: {
    images: ogImage('eLearning Mobile App Development Company in USA | Syntecho', '/mobile-app-development/education-software'),
    title: 'eLearning Mobile App Development Company in USA | Syntecho',
    description:
      'Custom e-learning mobile app development for educational institutions. We build interactive learning platforms, student portals & LMS integrations.',
    type: 'website',
    url: 'https://www.syntecho.com/mobile-app-development/education-software',
  },
}

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: mobileAppDevelopmentEducationFaqs.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: faq.answer,
    },
  })),
}

export default function MobileAppDevelopmentEducationPage() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <MobileAppDevelopmentEducationPageClient />
    </main>
  )
}
