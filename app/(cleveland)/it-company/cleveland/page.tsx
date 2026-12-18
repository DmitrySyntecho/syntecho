import type { Metadata } from 'next'
import { ITCompanyClevelandPageClient } from './it-company-cleveland-page-client'
import { itCompanyClevelandFaqs } from './content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/it-company/cleveland',
  },
  title: 'IT Company in Cleveland — IT Services, Solutions & Software in Cleveland | Syntecho',
  description:
    'Transform your business with our comprehensive IT services and strategic consulting in Cleveland. Partner with us for innovative and effective solutions.',
  keywords:
    'it company cleveland, it services cleveland, it solutions company cleveland, software and it services cleveland, managed it services cleveland',
  openGraph: {
    images: ogImage('IT Company in Cleveland — IT Services, Solutions & Software in Cleveland | Syntecho', '/it-company/cleveland'),
    title: 'IT Company in Cleveland — IT Services, Solutions & Software in Cleveland | Syntecho',
    description:
      'Transform your business with our comprehensive IT services and strategic consulting in Cleveland. Partner with us for innovative and effective solutions.',
    type: 'website',
    url: 'https://www.syntecho.com/it-company/cleveland',
  },
}

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: itCompanyClevelandFaqs.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: faq.answer,
    },
  })),
}

export default function ITCompanyClevelandPage() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <ITCompanyClevelandPageClient />
    </main>
  )
}
