import type { Metadata } from 'next'
import { ITCompanyDallasPageClient } from './it-company-dallas-page-client'
import { itCompanyDallasFaqs } from './content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/it-company/dallas',
  },
  title: 'IT Company in Dallas — IT Services, Solutions & Software in Dallas | Syntecho',
  description:
    'Transform your business with our comprehensive IT services and strategic consulting in Dallas. Partner with us for innovative and effective solutions.',
  keywords:
    'it company dallas, it services dallas, it solutions company dallas, software and it services dallas, managed it services dallas',
  openGraph: {
    images: ogImage('IT Company in Dallas — IT Services, Solutions & Software in Dallas | Syntecho', '/it-company/dallas'),
    title: 'IT Company in Dallas — IT Services, Solutions & Software in Dallas | Syntecho',
    description:
      'Transform your business with our comprehensive IT services and strategic consulting in Dallas. Partner with us for innovative and effective solutions.',
    type: 'website',
    url: 'https://www.syntecho.com/it-company/dallas',
  },
}

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: itCompanyDallasFaqs.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: faq.answer,
    },
  })),
}

export default function ITCompanyDallasPage() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <ITCompanyDallasPageClient />
    </main>
  )
}
