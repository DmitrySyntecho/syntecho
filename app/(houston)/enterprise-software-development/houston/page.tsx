import type { Metadata } from 'next'
import { EnterpriseSoftwareDevelopmentHoustonPageClient } from './enterprise-software-development-houston-page-client'
import { enterpriseSoftwareDevelopmentHoustonFaqs } from './content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/enterprise-software-development/houston',
  },
  title: 'Enterprise Software Development Company in Houston | Syntecho',
  description:
    'Transform your business with Syntecho, the premier enterprise software development company in Houston, specializing in custom software solutions.',
  keywords:
    'enterprise software development Houston, enterprise app development Houston, legacy modernization Houston',
  openGraph: {
    images: ogImage('Enterprise Software Development Company in Houston | Syntecho', '/enterprise-software-development/houston'),
    title: 'Enterprise Software Development Company in Houston | Syntecho',
    description:
      'Transform your business with Syntecho, the premier enterprise software development company in Houston, specializing in custom software solutions.',
    type: 'website',
    url: 'https://www.syntecho.com/enterprise-software-development/houston',
  },
}

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: enterpriseSoftwareDevelopmentHoustonFaqs.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: faq.answer,
    },
  })),
}

export default function EnterpriseSoftwareDevelopmentHoustonPage() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <EnterpriseSoftwareDevelopmentHoustonPageClient />
    </main>
  )
}
