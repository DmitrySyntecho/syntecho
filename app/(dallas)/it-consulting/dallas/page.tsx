import type { Metadata } from 'next'
import { ITConsultingDallasPageClient } from './it-consulting-dallas-page-client'
import { itConsultingDallasFaqs } from './content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/it-consulting/dallas',
  },
  robots: {
    index: false,
    follow: false,
    googleBot: {
      index: false,
      follow: false,
    },
  },
  title: 'IT service company in Dallas | Syntecho',
  description:
    'Unlock the potential of your business with our specialized IT consulting and managed services. Improve efficiency and security with our committed team based in Dallas',
  openGraph: {
    images: ogImage('IT service company in Dallas | Syntecho', '/it-consulting/dallas'),
    title: 'IT service company in Dallas | Syntecho',
    description:
      'Unlock the potential of your business with our specialized IT consulting and managed services. Improve efficiency and security with our committed team based in Dallas',
    type: 'website',
    url: 'https://www.syntecho.com/it-consulting/dallas',
  },
}

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: itConsultingDallasFaqs.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: faq.answer,
    },
  })),
}

export default function ITConsultingDallasPage() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <ITConsultingDallasPageClient />
    </main>
  )
}
