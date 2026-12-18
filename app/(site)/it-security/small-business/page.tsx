import type { Metadata } from 'next'
import { ITSecurityServicesPage } from '@/components/it-security-services/it-security-services-page'
import {
  itSecuritySmallBusinessFaqs,
  itSecuritySmallBusinessPageConfig,
} from '@/lib/it-security-document-content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/it-security/small-business',
  },
  title: 'Cybersecurity Services for Small Business in USA | Syntecho',
  description:
    'Affordable IT security services for small businesses. We implement cybersecurity solutions to protect your data, network & systems from modern threats.',
  openGraph: {
    images: ogImage('Cybersecurity Services for Small Business in USA | Syntecho', '/it-security/small-business'),
    title: 'Cybersecurity Services for Small Business in USA | Syntecho',
    description:
      'Affordable IT security services for small businesses. We implement cybersecurity solutions to protect your data, network & systems from modern threats.',
    type: 'website',
    url: 'https://www.syntecho.com/it-security/small-business',
  },
}

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: itSecuritySmallBusinessFaqs.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: faq.answer,
    },
  })),
}

export default function ITSecuritySmallBusinessPageRoute() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <ITSecurityServicesPage config={itSecuritySmallBusinessPageConfig} />
    </main>
  )
}
