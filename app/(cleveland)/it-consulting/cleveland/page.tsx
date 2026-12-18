import type { Metadata } from 'next'
import { ITConsultingClevelandPageClient } from './it-consulting-cleveland-page-client'
import { itConsultingClevelandFaqs } from './content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/it-consulting/cleveland',
  },
  robots: {
    index: false,
    follow: false,
    googleBot: {
      index: false,
      follow: false,
    },
  },
  title: 'IT service company in Cleveland | Syntecho',
  description:
    'Unlock the potential of your business with our specialized IT consulting and managed services. Improve efficiency and security with our committed team based in Cleveland',
  openGraph: {
    images: ogImage('IT service company in Cleveland | Syntecho', '/it-consulting/cleveland'),
    title: 'IT service company in Cleveland | Syntecho',
    description:
      'Unlock the potential of your business with our specialized IT consulting and managed services. Improve efficiency and security with our committed team based in Cleveland',
    type: 'website',
    url: 'https://www.syntecho.com/it-consulting/cleveland',
  },
}

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: itConsultingClevelandFaqs.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: faq.answer,
    },
  })),
}

export default function ITConsultingClevelandPage() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <ITConsultingClevelandPageClient />
    </main>
  )
}
