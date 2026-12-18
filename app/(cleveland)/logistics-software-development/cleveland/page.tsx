import type { Metadata } from 'next'
import { LogisticsSoftwareDevelopmentClevelandPageClient } from './logistics-software-development-cleveland-page-client'
import { logisticsSoftwareDevelopmentClevelandFaqs } from './content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/logistics-software-development/cleveland',
  },
  title: 'Logistics Software Development Company in Cleveland | Syntecho',
  description:
    'Transform your logistics operations with Syntecho, a premier software development company in Cleveland, specializing in tailored solutions for your business needs.',
  openGraph: {
    images: ogImage('Logistics Software Development Company in Cleveland | Syntecho', '/logistics-software-development/cleveland'),
    title: 'Logistics Software Development Company in Cleveland | Syntecho',
    description:
      'Transform your logistics operations with Syntecho, a premier software development company in Cleveland, specializing in tailored solutions for your business needs.',
    type: 'website',
    url: 'https://www.syntecho.com/logistics-software-development/cleveland',
  },
}

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: logisticsSoftwareDevelopmentClevelandFaqs.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: faq.answer,
    },
  })),
}

export default function LogisticsSoftwareDevelopmentClevelandPage() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <LogisticsSoftwareDevelopmentClevelandPageClient />
    </main>
  )
}
