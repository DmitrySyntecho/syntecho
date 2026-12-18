import type { Metadata } from 'next'
import { ITCompanyNewYorkPageClient } from './it-company-new-york-page-client'
import { itCompanyNewYorkFaqs } from './content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/it-company/new-york',
  },
  title: 'IT Company in New York — IT Services, Solutions & Software in New York | Syntecho',
  description:
    'Transform your business with our comprehensive IT services and strategic consulting in New York. Partner with us for innovative and effective solutions.',
  keywords:
    'it company new york, it services new york, it solutions company new york, software and it services new york, managed it services nyc',
  openGraph: {
    images: ogImage('IT Company in New York — IT Services, Solutions & Software in New York | Syntecho', '/it-company/new-york'),
    title: 'IT Company in New York — IT Services, Solutions & Software in New York | Syntecho',
    description:
      'Transform your business with our comprehensive IT services and strategic consulting in New York. Partner with us for innovative and effective solutions.',
    type: 'website',
    url: 'https://www.syntecho.com/it-company/new-york',
  },
}

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: itCompanyNewYorkFaqs.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: faq.answer,
    },
  })),
}

export default function ITCompanyNewYorkPage() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <ITCompanyNewYorkPageClient />
    </main>
  )
}
