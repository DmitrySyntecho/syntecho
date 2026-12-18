import type { Metadata } from 'next'
import { AIIntegrationPage } from '@/components/ai-integration/ai-integration-page'
import { aiIntegrationCityPages } from '@/lib/ai-integration-document-content'

import { ogImage } from '@/lib/og'
const faqs = aiIntegrationCityPages['new-york'].faq.items

export const metadata: Metadata = {
  alternates: {
    canonical: '/ai-integration/new-york',
  },
  title: 'Ai Integration Services in New York | Syntecho',
  description:
    "Unlock the power of AI with Syntecho's integration services in New York, embedding intelligent automation and machine learning into your business systems.",
  openGraph: {
    images: ogImage('Ai Integration Services in New York | Syntecho', '/ai-integration/new-york'),
    title: 'Ai Integration Services in New York | Syntecho',
    description:
      "Unlock the power of AI with Syntecho's integration services in New York, embedding intelligent automation and machine learning into your business systems.",
    type: 'website',
    url: 'https://www.syntecho.com/ai-integration/new-york',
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

export default function AIIntegrationNewYorkPage() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <AIIntegrationPage config={aiIntegrationCityPages['new-york']} />
    </main>
  )
}
