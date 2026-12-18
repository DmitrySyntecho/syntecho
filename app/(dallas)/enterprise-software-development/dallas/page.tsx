import type { Metadata } from 'next'
import { EnterpriseSoftwareDevelopmentDallasPageClient } from './enterprise-software-development-dallas-page-client'
import { enterpriseSoftwareDevelopmentDallasFaqs } from './content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/enterprise-software-development/dallas',
  },
  title: 'Enterprise Software Development Company in Dallas| Syntecho',
  description:
    'Transform your business with Syntecho, the premier enterprise software development company in Dallas, specializing in custom software solutions.',
  keywords:
    'enterprise software development Dallas, enterprise app development Dallas, legacy modernization Dallas',
  openGraph: {
    images: ogImage('Enterprise Software Development Company in Dallas| Syntecho', '/enterprise-software-development/dallas'),
    title: 'Enterprise Software Development Company in Dallas| Syntecho',
    description:
      'Transform your business with Syntecho, the premier enterprise software development company in Dallas, specializing in custom software solutions.',
    type: 'website',
    url: 'https://www.syntecho.com/enterprise-software-development/dallas',
  },
}

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: enterpriseSoftwareDevelopmentDallasFaqs.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: faq.answer,
    },
  })),
}

export default function EnterpriseSoftwareDevelopmentDallasPage() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <EnterpriseSoftwareDevelopmentDallasPageClient />
    </main>
  )
}
