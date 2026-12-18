import type { Metadata } from 'next'
import { AIIntegrationPage } from '@/components/ai-integration/ai-integration-page'
import {
  aiIntegrationMainFaqs,
  aiIntegrationMainPageConfig,
} from '@/lib/ai-integration-document-content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/ai-integration',
  },
  title: 'Ai Integration Services in USA | Syntecho',
  description:
    "Unlock the power of AI with Syntecho's integration services in the USA, embedding intelligent automation and machine learning into your business systems.",
  openGraph: {
    images: ogImage('Ai Integration Services in USA | Syntecho', '/ai-integration'),
    title: 'Ai Integration Services in USA | Syntecho',
    description:
      "Unlock the power of AI with Syntecho's integration services in the USA, embedding intelligent automation and machine learning into your business systems.",
    type: 'website',
    url: 'https://www.syntecho.com/ai-integration',
  },
}

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: aiIntegrationMainFaqs.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: faq.answer,
    },
  })),
}

export default function AIIntegrationPageRoute() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <AIIntegrationPage config={aiIntegrationMainPageConfig} />
    </main>
  )
}
