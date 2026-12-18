import type { Metadata } from 'next'
import { SaaSDevelopmentPageClient } from './saas-development-page-client'
import { saasDevelopmentFaqs } from './content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  title: 'SaaS Development Agency in USA | Syntecho',
  description:
    'Partner with Syntecho, the premier SaaS development agency in the USA. We create scalable, user-friendly applications that empower your business to succeed.',
  keywords:
    'SaaS development, SaaS development company, SaaS application development, SaaS software development, cloud application development, hire SaaS developer',
  alternates: {
    canonical: '/saas-development',
  },
  openGraph: {
    images: ogImage('SaaS Development Agency in USA | Syntecho', '/saas-development'),
    title: 'SaaS Development Agency in USA | Syntecho',
    description:
      'Partner with Syntecho, the premier SaaS development agency in the USA. We create scalable, user-friendly applications that empower your business to succeed.',
    type: 'website',
    url: 'https://www.syntecho.com/saas-development',
  },
}

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: saasDevelopmentFaqs.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: faq.answer,
    },
  })),
}

export default function SaaSDevelopmentPage() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <SaaSDevelopmentPageClient />
    </main>
  )
}
