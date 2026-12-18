import type { Metadata } from 'next'
import { FintechSoftwareDevelopmentClevelandPageClient } from './fintech-software-development-cleveland-page-client'
import { fintechSoftwareDevelopmentClevelandFaqs } from './content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/fintech-software-development/cleveland',
  },
  title: 'Fintech Software Development Company in Cleveland| Syntecho',
  description:
    'Unlock your fintech potential with Syntecho, a premier software development company in Cleveland. Experience innovation and excellence in every project.',
  openGraph: {
    images: ogImage('Fintech Software Development Company in Cleveland| Syntecho', '/fintech-software-development/cleveland'),
    title: 'Fintech Software Development Company in Cleveland| Syntecho',
    description:
      'Unlock your fintech potential with Syntecho, a premier software development company in Cleveland. Experience innovation and excellence in every project.',
    type: 'website',
    url: 'https://www.syntecho.com/fintech-software-development/cleveland',
  },
}

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: fintechSoftwareDevelopmentClevelandFaqs.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: faq.answer,
    },
  })),
}

export default function FintechSoftwareDevelopmentClevelandPage() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <FintechSoftwareDevelopmentClevelandPageClient />
    </main>
  )
}
