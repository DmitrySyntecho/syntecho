import type { Metadata } from 'next'
import { EnterpriseSoftwareDevelopmentClevelandPageClient } from './enterprise-software-development-cleveland-page-client'
import { enterpriseSoftwareDevelopmentClevelandFaqs } from './content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/enterprise-software-development/cleveland',
  },
  title: 'Enterprise Software Development Company in Cleveland | Syntecho',
  description:
    'Transform your business with Syntecho, the premier enterprise software development company in Cleveland, specializing in custom software solutions.',
  keywords:
    'enterprise software development Cleveland, enterprise app development Cleveland, legacy modernization Cleveland',
  openGraph: {
    images: ogImage('Enterprise Software Development Company in Cleveland | Syntecho', '/enterprise-software-development/cleveland'),
    title: 'Enterprise Software Development Company in Cleveland | Syntecho',
    description:
      'Transform your business with Syntecho, the premier enterprise software development company in Cleveland, specializing in custom software solutions.',
    type: 'website',
    url: 'https://www.syntecho.com/enterprise-software-development/cleveland',
  },
}

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: enterpriseSoftwareDevelopmentClevelandFaqs.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: faq.answer,
    },
  })),
}

export default function EnterpriseSoftwareDevelopmentClevelandPage() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <EnterpriseSoftwareDevelopmentClevelandPageClient />
    </main>
  )
}
