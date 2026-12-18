import type { Metadata } from 'next'
import { EnterpriseSoftwareDevelopmentNewYorkPageClient } from './enterprise-software-development-new-york-page-client'
import { enterpriseSoftwareDevelopmentNewYorkFaqs } from './content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/enterprise-software-development/new-york',
  },
  title: 'Enterprise Software Development Company in New York | Syntecho',
  description:
    'Transform your business with Syntecho, the premier enterprise software development company in New York, specializing in custom software solutions.',
  keywords:
    'enterprise software development New York, enterprise app development NYC, legacy modernization New York',
  openGraph: {
    images: ogImage('Enterprise Software Development Company in New York | Syntecho', '/enterprise-software-development/new-york'),
    title: 'Enterprise Software Development Company in New York | Syntecho',
    description:
      'Transform your business with Syntecho, the premier enterprise software development company in New York, specializing in custom software solutions.',
    type: 'website',
    url: 'https://www.syntecho.com/enterprise-software-development/new-york',
  },
}

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: enterpriseSoftwareDevelopmentNewYorkFaqs.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: faq.answer,
    },
  })),
}

export default function EnterpriseSoftwareDevelopmentNewYorkPage() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <EnterpriseSoftwareDevelopmentNewYorkPageClient />
    </main>
  )
}
