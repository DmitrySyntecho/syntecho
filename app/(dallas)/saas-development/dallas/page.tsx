import type { Metadata } from 'next'
import { SaaSDevelopmentDallasPageClient } from './saas-development-dallas-page-client'
import { saasDevelopmentDallasFaqs } from './content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/saas-development/dallas',
  },
  title: 'SaaS Development Agency in Dallas | Syntecho',
  description:
    'Partner with Syntecho, the premier SaaS development agency in Dallas. We create scalable, user-friendly applications that empower your business to succeed.',
  keywords:
    'saas development Dallas, SaaS product development Dallas, multi-tenant software Dallas',
  openGraph: {
    images: ogImage('SaaS Development Agency in Dallas | Syntecho', '/saas-development/dallas'),
    title: 'SaaS Development Agency in Dallas | Syntecho',
    description:
      'Partner with Syntecho, the premier SaaS development agency in Dallas. We create scalable, user-friendly applications that empower your business to succeed.',
    type: 'website',
    url: 'https://www.syntecho.com/saas-development/dallas',
  },
}

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: saasDevelopmentDallasFaqs.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: faq.answer,
    },
  })),
}

export default function SaaSDevelopmentDallasPage() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <SaaSDevelopmentDallasPageClient />
    </main>
  )
}
