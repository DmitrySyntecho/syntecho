import type { Metadata } from 'next';
import { ITConsultingNewYorkPageClient } from './it-consulting-new-york-page-client'
import { itConsultingNewYorkFaqs } from './content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/it-consulting/new-york',
  },
  title: 'IT service company in New York | Syntecho',
  description:
    'Unlock the potential of your business with our specialized IT consulting and managed services. Improve efficiency and security with our committed team based in New York',
  openGraph: {
    images: ogImage('IT service company in New York | Syntecho', '/it-consulting/new-york'),
    title: 'IT service company in New York | Syntecho',
    description:
      'Unlock the potential of your business with our specialized IT consulting and managed services. Improve efficiency and security with our committed team based in New York',
    type: 'website',
    url: 'https://www.syntecho.com/it-consulting/new-york',
  },
}

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: itConsultingNewYorkFaqs.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: faq.answer,
    },
  })),
}

export default function ITConsultingNewYorkPage() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <ITConsultingNewYorkPageClient />
    </main>
  )
}
