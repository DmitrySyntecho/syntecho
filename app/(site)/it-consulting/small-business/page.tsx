import type { Metadata } from 'next'
import { ITConsultingSmallBusinessPageClient } from './it-consulting-small-business-page-client'
import { itConsultingSmallBusinessFaqs } from './content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/it-consulting/small-business',
  },
  title: 'IT Consulting for Small Business in USA | Syntecho',
  description:
    'Expert IT consulting for small businesses. We help you choose the right technology, build cost-effective solutions & accelerate your digital transformation',
  openGraph: {
    images: ogImage('IT Consulting for Small Business in USA | Syntecho', '/it-consulting/small-business'),
    title: 'IT Consulting for Small Business in USA | Syntecho',
    description:
      'Expert IT consulting for small businesses. We help you choose the right technology, build cost-effective solutions & accelerate your digital transformation',
    type: 'website',
    url: 'https://www.syntecho.com/it-consulting/small-business',
  },
}

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: itConsultingSmallBusinessFaqs.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: faq.answer,
    },
  })),
}

export default function ITConsultingSmallBusinessPage() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <ITConsultingSmallBusinessPageClient />
    </main>
  )
}
