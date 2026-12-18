import type { Metadata } from 'next'
import { FintechSoftwareDevelopmentDallasPageClient } from './fintech-software-development-dallas-page-client'
import { fintechSoftwareDevelopmentDallasFaqs } from './content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/fintech-software-development/dallas',
  },
  title: 'Fintech Software Development Company in Dallas | Syntecho',
  description:
    'Unlock your fintech potential with Syntecho, a premier software development company in Dallas. Experience innovation and excellence in every project.',
  openGraph: {
    images: ogImage('Fintech Software Development Company in Dallas | Syntecho', '/fintech-software-development/dallas'),
    title: 'Fintech Software Development Company in Dallas | Syntecho',
    description:
      'Unlock your fintech potential with Syntecho, a premier software development company in Dallas. Experience innovation and excellence in every project.',
    type: 'website',
    url: 'https://www.syntecho.com/fintech-software-development/dallas',
  },
}

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: fintechSoftwareDevelopmentDallasFaqs.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: faq.answer,
    },
  })),
}

export default function FintechSoftwareDevelopmentDallasPage() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <FintechSoftwareDevelopmentDallasPageClient />
    </main>
  )
}
