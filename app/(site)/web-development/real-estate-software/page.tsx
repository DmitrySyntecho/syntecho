import type { Metadata } from 'next'
import { WebDevelopmentRealEstatePageClient } from './web-development-real-estate-page-client'
import { webDevelopmentRealEstateFaqs } from './content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/web-development/real-estate-software',
  },
  title: 'Real Estate Web Development Company in USA | Syntecho',
  description:
    'Custom web development for real estate companies. We build property listing platforms, agent portals & MLS-integrated websites tailored to your business.',
  openGraph: {
    images: ogImage('Real Estate Web Development Company in USA | Syntecho', '/web-development/real-estate-software'),
    title: 'Real Estate Web Development Company in USA | Syntecho',
    description:
      'Custom web development for real estate companies. We build property listing platforms, agent portals & MLS-integrated websites tailored to your business.',
    type: 'website',
    url: 'https://www.syntecho.com/web-development/real-estate-software',
  },
}

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: webDevelopmentRealEstateFaqs.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: faq.answer,
    },
  })),
}

export default function WebDevelopmentRealEstatePage() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <WebDevelopmentRealEstatePageClient />
    </main>
  )
}
