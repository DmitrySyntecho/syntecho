import type { Metadata } from 'next';
import { ITConsultingChicagoPageClient } from './it-consulting-chicago-page-client'
import { itConsultingChicagoFaqs } from './content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/it-consulting/chicago',
  },
  title: 'IT service company in Chicago | Syntecho',
  description:
    'Unlock the potential of your business with our specialized IT consulting and managed services. Improve efficiency and security with our committed team based in Chicago',
  openGraph: {
    images: ogImage('IT service company in Chicago | Syntecho', '/it-consulting/chicago'),
    title: 'IT service company in Chicago | Syntecho',
    description:
      'Unlock the potential of your business with our specialized IT consulting and managed services. Improve efficiency and security with our committed team based in Chicago',
    type: 'website',
    url: 'https://www.syntecho.com/it-consulting/chicago',
  },
}

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: itConsultingChicagoFaqs.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: faq.answer,
    },
  })),
}

export default function ITConsultingChicagoPage() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <ITConsultingChicagoPageClient />
    </main>
  )
}
