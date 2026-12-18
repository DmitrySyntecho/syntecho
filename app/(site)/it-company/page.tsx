import type { Metadata } from 'next'
import { ITCompanyPageClient } from './it-company-page-client'
import { itCompanyFaqs } from './content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/it-company',
  },
  title: 'IT Company in USA — IT Services, Solutions & Software in USA | Syntecho',
  description:
    'Transform your business with our comprehensive IT services and strategic consulting in USA. Partner with us for innovative and effective solutions.',
  keywords:
    'it company usa, it services usa, it solutions company usa, software and it services usa, managed it services usa',
  openGraph: {
    images: ogImage('IT Company in USA — IT Services, Solutions & Software in USA | Syntecho', '/it-company'),
    title: 'IT Company in USA — IT Services, Solutions & Software in USA | Syntecho',
    description:
      'Transform your business with our comprehensive IT services and strategic consulting in USA. Partner with us for innovative and effective solutions.',
    type: 'website',
    url: 'https://www.syntecho.com/it-company',
  },
}

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: itCompanyFaqs.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: faq.answer,
    },
  })),
}

export default function ITCompanyPage() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <ITCompanyPageClient />
    </main>
  )
}
