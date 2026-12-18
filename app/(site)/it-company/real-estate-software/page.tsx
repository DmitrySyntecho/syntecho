import type { Metadata } from 'next'
import { ITCompanyRealEstatePageClient } from './it-company-real-estate-page-client'
import { itCompanyRealEstateFaqs } from './content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/it-company/real-estate-software',
  },
  title: 'IT Services for Real Estate Industry in USA | Syntecho',
  description:
    'Custom IT solutions for real estate businesses. We develop property management systems, CRM integrations & MLS platforms tailored to your operations.',
  keywords:
    'real estate it services usa, real estate software development usa, proptech development, mls idx integration, property management software development',
  openGraph: {
    images: ogImage('IT Services for Real Estate Industry in USA | Syntecho', '/it-company/real-estate-software'),
    title: 'IT Services for Real Estate Industry in USA | Syntecho',
    description:
      'Custom IT solutions for real estate businesses. We develop property management systems, CRM integrations & MLS platforms tailored to your operations.',
    type: 'website',
    url: 'https://www.syntecho.com/it-company/real-estate-software',
  },
}

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: itCompanyRealEstateFaqs.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: faq.answer,
    },
  })),
}

export default function ITCompanyRealEstatePage() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <ITCompanyRealEstatePageClient />
    </main>
  )
}
