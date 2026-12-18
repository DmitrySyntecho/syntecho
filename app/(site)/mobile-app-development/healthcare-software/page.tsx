import type { Metadata } from 'next'
import { MobileAppDevelopmentHealthcarePageClient } from './mobile-app-development-healthcare-page-client'
import { mobileAppDevelopmentHealthcareFaqs } from './content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/mobile-app-development/healthcare-software',
  },
  title: 'Healthcare Mobile App Development Services in USA | Syntecho',
  description:
    'Custom HIPAA-compliant mobile app development for healthcare providers. We build patient portals, EHR integrations & telemedicine apps tailored to your needs.',
  openGraph: {
    images: ogImage('Healthcare Mobile App Development Services in USA | Syntecho', '/mobile-app-development/healthcare-software'),
    title: 'Healthcare Mobile App Development Services in USA | Syntecho',
    description:
      'Custom HIPAA-compliant mobile app development for healthcare providers. We build patient portals, EHR integrations & telemedicine apps tailored to your needs.',
    type: 'website',
    url: 'https://www.syntecho.com/mobile-app-development/healthcare-software',
  },
}

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: mobileAppDevelopmentHealthcareFaqs.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: faq.answer,
    },
  })),
}

export default function MobileAppDevelopmentHealthcarePage() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <MobileAppDevelopmentHealthcarePageClient />
    </main>
  )
}
