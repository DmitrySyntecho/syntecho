import type { Metadata } from 'next'
import { EnterpriseSoftwareDevelopmentPageClient } from './enterprise-software-development-page-client'
import { enterpriseSoftwareDevelopmentFaqs } from './content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/enterprise-software-development',
  },
  title: 'Enterprise Software Development Company in USA | Syntecho',
  description:
    'Transform your business with Syntecho, the premier enterprise software development company in the USA, specializing in custom software solutions.',
  keywords:
    'enterprise software development, enterprise software development company, enterprise software solutions, custom enterprise software, enterprise modernization',
  openGraph: {
    images: ogImage('Enterprise Software Development Company in USA | Syntecho', '/enterprise-software-development'),
    title: 'Enterprise Software Development Company in USA | Syntecho',
    description:
      'Transform your business with Syntecho, the premier enterprise software development company in the USA, specializing in custom software solutions.',
    type: 'website',
    url: 'https://www.syntecho.com/enterprise-software-development',
  },
}

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: enterpriseSoftwareDevelopmentFaqs.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: faq.answer,
    },
  })),
}

export default function EnterpriseSoftwareDevelopmentMainPage() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <EnterpriseSoftwareDevelopmentPageClient />
    </main>
  )
}
