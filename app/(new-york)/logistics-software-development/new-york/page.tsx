import type { Metadata } from 'next'
import { LogisticsSoftwareDevelopmentNewYorkPageClient } from './logistics-software-development-new-york-page-client'
import { logisticsSoftwareDevelopmentNewYorkFaqs } from './content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/logistics-software-development/new-york',
  },
  title: 'Logistics Software Development Company in New York | Syntecho',
  description:
    'Transform your logistics operations with Syntecho, a premier software development company in New York, specializing in tailored solutions for your business needs.',
  openGraph: {
    images: ogImage('Logistics Software Development Company in New York | Syntecho', '/logistics-software-development/new-york'),
    title: 'Logistics Software Development Company in New York | Syntecho',
    description:
      'Transform your logistics operations with Syntecho, a premier software development company in New York, specializing in tailored solutions for your business needs.',
    type: 'website',
    url: 'https://www.syntecho.com/logistics-software-development/new-york',
  },
}

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: logisticsSoftwareDevelopmentNewYorkFaqs.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: faq.answer,
    },
  })),
}

export default function LogisticsSoftwareDevelopmentNewYorkPage() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <LogisticsSoftwareDevelopmentNewYorkPageClient />
    </main>
  )
}
