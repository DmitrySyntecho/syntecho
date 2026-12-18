import type { Metadata } from 'next'
import { FintechSoftwareDevelopmentChicagoPageClient } from './fintech-software-development-chicago-page-client'
import { fintechSoftwareDevelopmentChicagoFaqs } from './content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/fintech-software-development/chicago',
  },
  title: 'Fintech Software Development Company in Chicago | Syntecho',
  description:
    'Unlock your fintech potential with Syntecho, a premier software development company in Chicago. Experience innovation and excellence in every project.',
  openGraph: {
    images: ogImage('Fintech Software Development Company in Chicago | Syntecho', '/fintech-software-development/chicago'),
    title: 'Fintech Software Development Company in Chicago | Syntecho',
    description:
      'Unlock your fintech potential with Syntecho, a premier software development company in Chicago. Experience innovation and excellence in every project.',
    type: 'website',
    url: 'https://www.syntecho.com/fintech-software-development/chicago',
  },
}

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: fintechSoftwareDevelopmentChicagoFaqs.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: faq.answer,
    },
  })),
}

export default function FintechSoftwareDevelopmentChicagoPage() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <FintechSoftwareDevelopmentChicagoPageClient />
    </main>
  )
}
