import type { Metadata } from 'next'
import { ITSecurityServicesPage } from '@/components/it-security-services/it-security-services-page'
import {
  itSecurityEnterpriseFaqs,
  itSecurityEnterprisePageConfig,
} from '@/lib/it-security-document-content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/it-security/enterprise',
  },
  title: 'Enterprise Cybersecurity Services in USA | Syntecho',
  description:
    'Custom enterprise cybersecurity solutions. We develop security architecture, conduct audits, implement threat monitoring & protect your critical business data.',
  openGraph: {
    images: ogImage('Enterprise Cybersecurity Services in USA | Syntecho', '/it-security/enterprise'),
    title: 'Enterprise Cybersecurity Services in USA | Syntecho',
    description:
      'Custom enterprise cybersecurity solutions. We develop security architecture, conduct audits, implement threat monitoring & protect your critical business data.',
    type: 'website',
    url: 'https://www.syntecho.com/it-security/enterprise',
  },
}

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: itSecurityEnterpriseFaqs.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: faq.answer,
    },
  })),
}

export default function ITSecurityEnterprisePageRoute() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <ITSecurityServicesPage config={itSecurityEnterprisePageConfig} />
    </main>
  )
}
