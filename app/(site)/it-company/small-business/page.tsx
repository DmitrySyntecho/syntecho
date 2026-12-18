import type { Metadata } from 'next'
import { ITCompanySmallBusinessPageClient } from './it-company-small-business-page-client'
import { itCompanySmallBusinessFaqs } from './content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/it-company/small-business',
  },
  title: 'IT Services for Small Business in USA | Syntecho',
  description:
    'Tailored IT services for small businesses. We develop custom software, provide IT support & digital solutions that fit your budget and scale with you.',
  keywords:
    'small business it services usa, managed it services for small business, small business it support, outsourced it for small business, small business software development usa',
  openGraph: {
    images: ogImage('IT Services for Small Business in USA | Syntecho', '/it-company/small-business'),
    title: 'IT Services for Small Business in USA | Syntecho',
    description:
      'Tailored IT services for small businesses. We develop custom software, provide IT support & digital solutions that fit your budget and scale with you.',
    type: 'website',
    url: 'https://www.syntecho.com/it-company/small-business',
  },
}

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: itCompanySmallBusinessFaqs.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: faq.answer,
    },
  })),
}

export default function ITCompanySmallBusinessPage() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <ITCompanySmallBusinessPageClient />
    </main>
  )
}
