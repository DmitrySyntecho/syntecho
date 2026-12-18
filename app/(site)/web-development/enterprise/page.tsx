import type { Metadata } from 'next'
import { WebDevelopmentEnterprisePageClient } from './web-development-enterprise-page-client'
import { webDevelopmentEnterpriseFaqs } from './content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/web-development/enterprise',
  },
  title: 'Enterprise Web Development Company in USA | Syntecho',
  description:
    'Custom enterprise web development services. We build complex, scalable web platforms with advanced integrations, security & high-performance architecture.',
  openGraph: {
    images: ogImage('Enterprise Web Development Company in USA | Syntecho', '/web-development/enterprise'),
    title: 'Enterprise Web Development Company in USA | Syntecho',
    description:
      'Custom enterprise web development services. We build complex, scalable web platforms with advanced integrations, security & high-performance architecture.',
    type: 'website',
    url: 'https://www.syntecho.com/web-development/enterprise',
  },
}

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: webDevelopmentEnterpriseFaqs.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: faq.answer,
    },
  })),
}

export default function WebDevelopmentEnterprisePage() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <WebDevelopmentEnterprisePageClient />
    </main>
  )
}
