import type { Metadata } from 'next'
import { LogisticsSoftwareDevelopmentDallasPageClient } from './logistics-software-development-dallas-page-client'
import { logisticsSoftwareDevelopmentDallasFaqs } from './content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/logistics-software-development/dallas',
  },
  title: 'Logistics Software Development Company in Dallas | Syntecho',
  description:
    'Transform your logistics operations with Syntecho, a premier software development company in Dallas, specializing in tailored solutions for your business needs.',
  openGraph: {
    images: ogImage('Logistics Software Development Company in Dallas | Syntecho', '/logistics-software-development/dallas'),
    title: 'Logistics Software Development Company in Dallas | Syntecho',
    description:
      'Transform your logistics operations with Syntecho, a premier software development company in Dallas, specializing in tailored solutions for your business needs.',
    type: 'website',
    url: 'https://www.syntecho.com/logistics-software-development/dallas',
  },
}

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: logisticsSoftwareDevelopmentDallasFaqs.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: faq.answer,
    },
  })),
}

export default function LogisticsSoftwareDevelopmentDallasPage() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <LogisticsSoftwareDevelopmentDallasPageClient />
    </main>
  )
}
