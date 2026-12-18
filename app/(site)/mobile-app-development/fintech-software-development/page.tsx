import type { Metadata } from 'next'
import { MobileAppDevelopmentFintechPageClient } from './mobile-app-development-fintech-page-client'
import { mobileAppDevelopmentFintechFaqs } from './content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/mobile-app-development/fintech-software-development',
  },
  title: 'Fintech Mobile App Development Services in USA | Syntecho',
  description:
    'Custom mobile app development for fintech companies. We build secure payment apps, digital banking platforms, and financial tools with full regulatory compliance.',
  openGraph: {
    images: ogImage('Fintech Mobile App Development Services in USA | Syntecho', '/mobile-app-development/fintech-software-development'),
    title: 'Fintech Mobile App Development Services in USA | Syntecho',
    description:
      'Custom mobile app development for fintech companies. We build secure payment apps, digital banking platforms, and financial tools with full regulatory compliance.',
    type: 'website',
    url: 'https://www.syntecho.com/mobile-app-development/fintech-software-development',
  },
}

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: mobileAppDevelopmentFintechFaqs.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: faq.answer,
    },
  })),
}

export default function MobileAppDevelopmentFintechPage() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <MobileAppDevelopmentFintechPageClient />
    </main>
  )
}
