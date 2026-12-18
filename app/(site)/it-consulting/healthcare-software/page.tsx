import type { Metadata } from 'next'
import { ITConsultingHealthcarePageClient } from './it-consulting-healthcare-page-client'
import { itConsultingHealthcareFaqs } from './content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/it-consulting/healthcare-software',
  },
  title: 'IT Consulting for Healthcare Industry in USA | Syntecho',
  description:
    'Expert IT consulting for healthcare organizations. We help design and modernize healthcare software with HIPAA-compliant architecture and clear strategy',
  openGraph: {
    images: ogImage('IT Consulting for Healthcare Industry in USA | Syntecho', '/it-consulting/healthcare-software'),
    title: 'IT Consulting for Healthcare Industry in USA | Syntecho',
    description:
      'Expert IT consulting for healthcare organizations. We help design and modernize healthcare software with HIPAA-compliant architecture and clear strategy',
    type: 'website',
    url: 'https://www.syntecho.com/it-consulting/healthcare-software',
  },
}

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: itConsultingHealthcareFaqs.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: faq.answer,
    },
  })),
}

export default function ITConsultingHealthcarePage() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <ITConsultingHealthcarePageClient />
    </main>
  )
}
