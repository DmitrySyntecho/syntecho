import type { Metadata } from 'next'
import { AIConsultingPage } from '@/components/ai-consulting/ai-consulting-page'
import { aiConsultingMainFaqs, aiConsultingMainPageConfig } from '@/lib/ai-consulting-document-content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/ai-consulting',
  },
  title: 'AI Consulting Company in USA | AI Consultants & Agency Syntecho',
  description:
    'Transform your business with expert AI consulting. Our AI consultants help companies develop and implement AI strategies tailored for your goals. Contact us.',
  openGraph: {
    images: ogImage('AI Consulting Company in USA | AI Consultants & Agency Syntecho', '/ai-consulting'),
    title: 'AI Consulting Company in USA | AI Consultants & Agency Syntecho',
    description:
      'Transform your business with expert AI consulting. Our AI consultants help companies develop and implement AI strategies tailored for your goals. Contact us.',
    type: 'website',
    url: 'https://www.syntecho.com/ai-consulting',
  },
}

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: aiConsultingMainFaqs.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: faq.answer,
    },
  })),
}

export default function AIConsultingPageRoute() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <AIConsultingPage config={aiConsultingMainPageConfig} />
    </main>
  )
}
