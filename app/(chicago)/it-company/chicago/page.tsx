import type { Metadata } from 'next'
import { ITCompanyChicagoPageClient } from './it-company-chicago-page-client'
import { itCompanyChicagoFaqs } from './content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/it-company/chicago',
  },
  title: 'IT Company in Chicago — IT Services, Solutions & Software in Chicago | Syntecho',
  description:
    'Transform your business with our comprehensive IT services and strategic consulting in Chicago. Partner with us for innovative and effective solutions.',
  keywords:
    'it company chicago, it services chicago, it solutions company chicago, software and it services chicago, managed it services chicago',
  openGraph: {
    images: ogImage('IT Company in Chicago — IT Services, Solutions & Software in Chicago | Syntecho', '/it-company/chicago'),
    title: 'IT Company in Chicago — IT Services, Solutions & Software in Chicago | Syntecho',
    description:
      'Transform your business with our comprehensive IT services and strategic consulting in Chicago. Partner with us for innovative and effective solutions.',
    type: 'website',
    url: 'https://www.syntecho.com/it-company/chicago',
  },
}

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: itCompanyChicagoFaqs.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: faq.answer,
    },
  })),
}

export default function ITCompanyChicagoPage() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <ITCompanyChicagoPageClient />
    </main>
  )
}
