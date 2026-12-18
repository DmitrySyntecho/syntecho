import type { Metadata } from 'next'
import { SaaSDevelopmentChicagoPageClient } from './saas-development-chicago-page-client'
import { saasDevelopmentChicagoFaqs } from './content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/saas-development/chicago',
  },
  title: 'SaaS Development Agency in Chicago | Syntecho',
  description:
    'Partner with Syntecho, the premier SaaS development agency in Chicago. We create scalable, user-friendly applications that empower your business to succeed.',
  keywords:
    'saas development Chicago, SaaS product development Chicago, multi-tenant software Chicago',
  openGraph: {
    images: ogImage('SaaS Development Agency in Chicago | Syntecho', '/saas-development/chicago'),
    title: 'SaaS Development Agency in Chicago | Syntecho',
    description:
      'Partner with Syntecho, the premier SaaS development agency in Chicago. We create scalable, user-friendly applications that empower your business to succeed.',
    type: 'website',
    url: 'https://www.syntecho.com/saas-development/chicago',
  },
}

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: saasDevelopmentChicagoFaqs.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: faq.answer,
    },
  })),
}

export default function SaaSDevelopmentChicagoPage() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <SaaSDevelopmentChicagoPageClient />
    </main>
  )
}
