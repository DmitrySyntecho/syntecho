import type { Metadata } from 'next'
import { ITConsultingEnterprisePageClient } from './it-consulting-enterprise-page-client'
import { itConsultingEnterpriseFaqs } from './content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/it-consulting/enterprise',
  },
  title: 'Enterprise IT Consulting Services in USA | Syntecho',
  description:
    'Strategic IT consulting for enterprises. We help large businesses design tech roadmaps, modernize legacy systems & align IT strategy with business goals',
  openGraph: {
    images: ogImage('Enterprise IT Consulting Services in USA | Syntecho', '/it-consulting/enterprise'),
    title: 'Enterprise IT Consulting Services in USA | Syntecho',
    description:
      'Strategic IT consulting for enterprises. We help large businesses design tech roadmaps, modernize legacy systems & align IT strategy with business goals',
    type: 'website',
    url: 'https://www.syntecho.com/it-consulting/enterprise',
  },
}

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: itConsultingEnterpriseFaqs.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: faq.answer,
    },
  })),
}

export default function ITConsultingEnterprisePage() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <ITConsultingEnterprisePageClient />
    </main>
  )
}
