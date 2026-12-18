import type { Metadata } from 'next'
import { FintechSoftwareDevelopmentHoustonPageClient } from './fintech-software-development-houston-page-client'
import { fintechSoftwareDevelopmentHoustonFaqs } from './content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/fintech-software-development/houston',
  },
  title: 'Fintech Software Development Company in Houston | Syntecho',
  description:
    'Unlock your fintech potential with Syntecho, a premier software development company in Houston. Experience innovation and excellence in every project.',
  openGraph: {
    images: ogImage('Fintech Software Development Company in Houston | Syntecho', '/fintech-software-development/houston'),
    title: 'Fintech Software Development Company in Houston | Syntecho',
    description:
      'Unlock your fintech potential with Syntecho, a premier software development company in Houston. Experience innovation and excellence in every project.',
    type: 'website',
    url: 'https://www.syntecho.com/fintech-software-development/houston',
  },
}

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: fintechSoftwareDevelopmentHoustonFaqs.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: faq.answer,
    },
  })),
}

export default function FintechSoftwareDevelopmentHoustonPage() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <FintechSoftwareDevelopmentHoustonPageClient />
    </main>
  )
}
