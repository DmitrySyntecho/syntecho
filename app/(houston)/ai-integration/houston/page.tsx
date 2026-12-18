import type { Metadata } from 'next'
import { AIIntegrationPage } from '@/components/ai-integration/ai-integration-page'
import { aiIntegrationCityPages } from '@/lib/ai-integration-document-content'

import { ogImage } from '@/lib/og'
const faqs = aiIntegrationCityPages.houston.faq.items

export const metadata: Metadata = {
  alternates: {
    canonical: '/ai-integration/houston',
  },
  title: 'Ai Integration Services in Houston | Syntecho',
  description:
    "Unlock the power of AI with Syntecho's integration services in Houston, embedding intelligent automation and machine learning into your business systems.",
  openGraph: {
    images: ogImage('Ai Integration Services in Houston | Syntecho', '/ai-integration/houston'),
    title: 'Ai Integration Services in Houston | Syntecho',
    description:
      "Unlock the power of AI with Syntecho's integration services in Houston, embedding intelligent automation and machine learning into your business systems.",
    type: 'website',
    url: 'https://www.syntecho.com/ai-integration/houston',
  },
}

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: faq.answer,
    },
  })),
}

export default function AIIntegrationHoustonPage() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <AIIntegrationPage config={aiIntegrationCityPages.houston} />
    </main>
  )
}
