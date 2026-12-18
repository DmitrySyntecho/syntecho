import type { Metadata } from 'next'
import { AIConsultingPage } from '@/components/ai-consulting/ai-consulting-page'
import {
  aiConsultingSmallBusinessFaqs,
  aiConsultingSmallBusinessPageConfig,
} from '@/lib/ai-consulting-document-content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/ai-consulting/small-business',
  },
  title: 'AI Consulting Services for Small Business in USA | Syntecho',
  description:
    'AI consulting for small businesses. We identify automation opportunities, build custom AI tools & integrate intelligent solutions into your operations.',
  openGraph: {
    images: ogImage('AI Consulting Services for Small Business in USA | Syntecho', '/ai-consulting/small-business'),
    title: 'AI Consulting Services for Small Business in USA | Syntecho',
    description:
      'AI consulting for small businesses. We identify automation opportunities, build custom AI tools & integrate intelligent solutions into your operations.',
    type: 'website',
    url: 'https://www.syntecho.com/ai-consulting/small-business',
  },
}

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: aiConsultingSmallBusinessFaqs.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: faq.answer,
    },
  })),
}

export default function AIConsultingSmallBusinessPageRoute() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <AIConsultingPage config={aiConsultingSmallBusinessPageConfig} />
    </main>
  )
}
