import type { Metadata } from 'next'
import { ITCompanyHoustonPageClient } from './it-company-houston-page-client'
import { itCompanyHoustonFaqs } from './content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/it-company/houston',
  },
  title: 'IT Company in Houston — IT Services, Solutions & Software in Houston | Syntecho',
  description:
    'Transform your business with our comprehensive IT services and strategic consulting in Houston. Partner with us for innovative and effective solutions.',
  keywords:
    'it company houston, it services houston, it solutions company houston, software and it services houston, managed it services houston',
  openGraph: {
    images: ogImage('IT Company in Houston — IT Services, Solutions & Software in Houston | Syntecho', '/it-company/houston'),
    title: 'IT Company in Houston — IT Services, Solutions & Software in Houston | Syntecho',
    description:
      'Transform your business with our comprehensive IT services and strategic consulting in Houston. Partner with us for innovative and effective solutions.',
    type: 'website',
    url: 'https://www.syntecho.com/it-company/houston',
  },
}

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: itCompanyHoustonFaqs.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: faq.answer,
    },
  })),
}

export default function ITCompanyHoustonPage() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <ITCompanyHoustonPageClient />
    </main>
  )
}
