import type { Metadata } from 'next'
import { MobileAppDevelopmentEnterprisePageClient } from './mobile-app-development-enterprise-page-client'
import { mobileAppDevelopmentEnterpriseFaqs } from './content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/mobile-app-development/enterprise',
  },
  title: 'Enterprise Mobile App Development Company in USA | Syntecho',
  description:
    'Custom enterprise mobile app development services. We build scalable, secure business apps with ERP integrations, SSO & enterprise-grade architecture.',
  openGraph: {
    images: ogImage('Enterprise Mobile App Development Company in USA | Syntecho', '/mobile-app-development/enterprise'),
    title: 'Enterprise Mobile App Development Company in USA | Syntecho',
    description:
      'Custom enterprise mobile app development services. We build scalable, secure business apps with ERP integrations, SSO & enterprise-grade architecture.',
    type: 'website',
    url: 'https://www.syntecho.com/mobile-app-development/enterprise',
  },
}

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: mobileAppDevelopmentEnterpriseFaqs.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: faq.answer,
    },
  })),
}

export default function MobileAppDevelopmentEnterprisePage() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <MobileAppDevelopmentEnterprisePageClient />
    </main>
  )
}
