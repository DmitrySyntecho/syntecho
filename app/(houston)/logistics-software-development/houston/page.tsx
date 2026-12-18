import type { Metadata } from 'next'
import { LogisticsSoftwareDevelopmentHoustonPageClient } from './logistics-software-development-houston-page-client'
import { logisticsSoftwareDevelopmentHoustonFaqs } from './content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/logistics-software-development/houston',
  },
  title: 'Logistics Software Development Company in Houston | Syntecho',
  description:
    'Transform your logistics operations with Syntecho, a premier software development company in Houston, specializing in tailored solutions for your business needs.',
  openGraph: {
    images: ogImage('Logistics Software Development Company in Houston | Syntecho', '/logistics-software-development/houston'),
    title: 'Logistics Software Development Company in Houston | Syntecho',
    description:
      'Transform your logistics operations with Syntecho, a premier software development company in Houston, specializing in tailored solutions for your business needs.',
    type: 'website',
    url: 'https://www.syntecho.com/logistics-software-development/houston',
  },
}

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: logisticsSoftwareDevelopmentHoustonFaqs.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: faq.answer,
    },
  })),
}

export default function LogisticsSoftwareDevelopmentHoustonPage() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <LogisticsSoftwareDevelopmentHoustonPageClient />
    </main>
  )
}
