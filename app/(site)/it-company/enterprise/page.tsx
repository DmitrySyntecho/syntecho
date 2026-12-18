import type { Metadata } from 'next'
import { ITCompanyEnterprisePageClient } from './it-company-enterprise-page-client'
import { itCompanyEnterpriseFaqs } from './content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/it-company/enterprise',
  },
  title: 'Enterprise IT Services & Solutions in USA | Syntecho',
  description:
    'Full-cycle enterprise IT services. We develop custom software, deliver IT consulting, system integration & managed services for large-scale businesses.',
  keywords:
    'enterprise it services usa, enterprise software solutions usa, enterprise it consulting, enterprise managed services, enterprise software development usa',
  openGraph: {
    images: ogImage('Enterprise IT Services & Solutions in USA | Syntecho', '/it-company/enterprise'),
    title: 'Enterprise IT Services & Solutions in USA | Syntecho',
    description:
      'Full-cycle enterprise IT services. We develop custom software, deliver IT consulting, system integration & managed services for large-scale businesses.',
    type: 'website',
    url: 'https://www.syntecho.com/it-company/enterprise',
  },
}

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: itCompanyEnterpriseFaqs.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: faq.answer,
    },
  })),
}

export default function ITCompanyEnterprisePage() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <ITCompanyEnterprisePageClient />
    </main>
  )
}
