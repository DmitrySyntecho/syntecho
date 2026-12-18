import type { Metadata } from 'next'
import { FintechSoftwareDevelopmentNewYorkPageClient } from './fintech-software-development-new-york-page-client'
import { fintechSoftwareDevelopmentNewYorkFaqs } from './content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/fintech-software-development/new-york',
  },
  title: 'Fintech Software Development Company in New York | Syntecho',
  description:
    'Unlock your fintech potential with Syntecho, a premier software development company in New York. Experience innovation and excellence in every project.',
  openGraph: {
    images: ogImage('Fintech Software Development Company in New York | Syntecho', '/fintech-software-development/new-york'),
    title: 'Fintech Software Development Company in New York | Syntecho',
    description:
      'Unlock your fintech potential with Syntecho, a premier software development company in New York. Experience innovation and excellence in every project.',
    type: 'website',
    url: 'https://www.syntecho.com/fintech-software-development/new-york',
  },
}

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: fintechSoftwareDevelopmentNewYorkFaqs.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: faq.answer,
    },
  })),
}

export default function FintechSoftwareDevelopmentNewYorkPage() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <FintechSoftwareDevelopmentNewYorkPageClient />
    </main>
  )
}
