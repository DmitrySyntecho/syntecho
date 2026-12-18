import type { Metadata } from 'next'
import { EnterpriseSoftwareDevelopmentChicagoPageClient } from './enterprise-software-development-chicago-page-client'
import { enterpriseSoftwareDevelopmentChicagoFaqs } from './content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/enterprise-software-development/chicago',
  },
  title: 'Enterprise Software Development Company in Chicago| Syntecho',
  description:
    'Transform your business with Syntecho, the premier enterprise software development company in Chicago, specializing in custom software solutions.',
  keywords:
    'enterprise software development Chicago, enterprise app development Chicago, legacy modernization Chicago',
  openGraph: {
    images: ogImage('Enterprise Software Development Company in Chicago| Syntecho', '/enterprise-software-development/chicago'),
    title: 'Enterprise Software Development Company in Chicago| Syntecho',
    description:
      'Transform your business with Syntecho, the premier enterprise software development company in Chicago, specializing in custom software solutions.',
    type: 'website',
    url: 'https://www.syntecho.com/enterprise-software-development/chicago',
  },
}

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: enterpriseSoftwareDevelopmentChicagoFaqs.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: faq.answer,
    },
  })),
}

export default function EnterpriseSoftwareDevelopmentChicagoPage() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <EnterpriseSoftwareDevelopmentChicagoPageClient />
    </main>
  )
}
