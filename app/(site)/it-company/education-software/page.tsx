import type { Metadata } from 'next'
import { ITCompanyEducationPageClient } from './it-company-education-page-client'
import { itCompanyEducationFaqs } from './content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/it-company/education-software',
  },
  title: 'IT Services for Education Industry in USA | Syntecho',
  description:
    'Custom IT solutions for educational institutions. We develop learning management systems, student portals & e-learning platforms tailored to your needs.',
  keywords:
    'education it services usa, education software development usa, edtech development, lms integration, student portal development',
  openGraph: {
    images: ogImage('IT Services for Education Industry in USA | Syntecho', '/it-company/education-software'),
    title: 'IT Services for Education Industry in USA | Syntecho',
    description:
      'Custom IT solutions for educational institutions. We develop learning management systems, student portals & e-learning platforms tailored to your needs.',
    type: 'website',
    url: 'https://www.syntecho.com/it-company/education-software',
  },
}

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: itCompanyEducationFaqs.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: faq.answer,
    },
  })),
}

export default function ITCompanyEducationPage() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <ITCompanyEducationPageClient />
    </main>
  )
}
