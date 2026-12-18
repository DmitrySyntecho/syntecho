import type { Metadata } from 'next'
import { SaaSDevelopmentNewYorkPageClient } from './saas-development-new-york-page-client'
import { saasDevelopmentNewYorkFaqs } from './content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/saas-development/new-york',
  },
  title: 'SaaS Development Agency in New York | Syntecho',
  description:
    'Partner with Syntecho, the premier SaaS development agency in New York. We create scalable, user-friendly applications that empower your business to succeed.',
  keywords:
    'saas development New York, SaaS product development NYC, multi-tenant software New York',
  openGraph: {
    images: ogImage('SaaS Development Agency in New York | Syntecho', '/saas-development/new-york'),
    title: 'SaaS Development Agency in New York | Syntecho',
    description:
      'Partner with Syntecho, the premier SaaS development agency in New York. We create scalable, user-friendly applications that empower your business to succeed.',
    type: 'website',
    url: 'https://www.syntecho.com/saas-development/new-york',
  },
}

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: saasDevelopmentNewYorkFaqs.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: faq.answer,
    },
  })),
}

export default function SaaSDevelopmentNewYorkPage() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <SaaSDevelopmentNewYorkPageClient />
    </main>
  )
}
