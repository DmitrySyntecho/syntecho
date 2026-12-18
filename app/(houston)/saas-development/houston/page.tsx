import type { Metadata } from 'next'
import { SaaSDevelopmentHoustonPageClient } from './saas-development-houston-page-client'
import { saasDevelopmentHoustonFaqs } from './content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/saas-development/houston',
  },
  title: 'SaaS Development Agency in Houston | Syntecho',
  description:
    'Partner with Syntecho, the premier SaaS development agency in Houston. We create scalable, user-friendly applications that empower your business to succeed.',
  keywords:
    'saas development Houston, SaaS product development Houston, multi-tenant software Houston',
  openGraph: {
    images: ogImage('SaaS Development Agency in Houston | Syntecho', '/saas-development/houston'),
    title: 'SaaS Development Agency in Houston | Syntecho',
    description:
      'Partner with Syntecho, the premier SaaS development agency in Houston. We create scalable, user-friendly applications that empower your business to succeed.',
    type: 'website',
    url: 'https://www.syntecho.com/saas-development/houston',
  },
}

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: saasDevelopmentHoustonFaqs.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: faq.answer,
    },
  })),
}

export default function SaaSDevelopmentHoustonPage() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <SaaSDevelopmentHoustonPageClient />
    </main>
  )
}
