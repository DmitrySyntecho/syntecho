import type { Metadata } from 'next'
import { ITConsultingHoustonPageClient } from './it-consulting-houston-page-client'
import { itConsultingHoustonFaqs } from './content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/it-consulting/houston',
  },
  robots: {
    index: false,
    follow: false,
    googleBot: {
      index: false,
      follow: false,
    },
  },
  title: 'IT service company in Houston | Syntecho',
  description:
    'Unlock the potential of your business with our specialized IT consulting and managed services. Improve efficiency and security with our committed team based in Houston',
  openGraph: {
    images: ogImage('IT service company in Houston | Syntecho', '/it-consulting/houston'),
    title: 'IT service company in Houston | Syntecho',
    description:
      'Unlock the potential of your business with our specialized IT consulting and managed services. Improve efficiency and security with our committed team based in Houston',
    type: 'website',
    url: 'https://www.syntecho.com/it-consulting/houston',
  },
}

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: itConsultingHoustonFaqs.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: faq.answer,
    },
  })),
}

export default function ITConsultingHoustonPage() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <ITConsultingHoustonPageClient />
    </main>
  )
}
