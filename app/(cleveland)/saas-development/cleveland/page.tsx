import type { Metadata } from 'next'
import { SaaSDevelopmentClevelandPageClient } from './saas-development-cleveland-page-client'
import { saasDevelopmentClevelandFaqs } from './content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/saas-development/cleveland',
  },
  title: 'SaaS Development Agency in Cleveland | Syntecho',
  description:
    'Partner with Syntecho, the premier SaaS development agency in Cleveland. We create scalable, user-friendly applications that empower your business to succeed.',
  keywords:
    'saas development Cleveland, SaaS product development Cleveland, multi-tenant software Cleveland',
  openGraph: {
    images: ogImage('SaaS Development Agency in Cleveland | Syntecho', '/saas-development/cleveland'),
    title: 'SaaS Development Agency in Cleveland | Syntecho',
    description:
      'Partner with Syntecho, the premier SaaS development agency in Cleveland. We create scalable, user-friendly applications that empower your business to succeed.',
    type: 'website',
    url: 'https://www.syntecho.com/saas-development/cleveland',
  },
}

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: saasDevelopmentClevelandFaqs.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: faq.answer,
    },
  })),
}

export default function SaaSDevelopmentClevelandPage() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <SaaSDevelopmentClevelandPageClient />
    </main>
  )
}
