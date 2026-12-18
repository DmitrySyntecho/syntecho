import type { Metadata } from 'next'
import { AIIntegrationPage } from '@/components/ai-integration/ai-integration-page'
import { aiIntegrationCityPages } from '@/lib/ai-integration-document-content'

import { ogImage } from '@/lib/og'
const faqs = aiIntegrationCityPages.chicago.faq.items

export const metadata: Metadata = {
  alternates: {
    canonical: '/ai-integration/chicago',
  },
  title: 'Ai Integration Services in Chicago | Syntecho',
  description:
    "Unlock the power of AI with Syntecho's integration services in Chicago, embedding intelligent automation and machine learning into your business systems.",
  openGraph: {
    images: ogImage('Ai Integration Services in Chicago | Syntecho', '/ai-integration/chicago'),
    title: 'Ai Integration Services in Chicago | Syntecho',
    description:
      "Unlock the power of AI with Syntecho's integration services in Chicago, embedding intelligent automation and machine learning into your business systems.",
    type: 'website',
    url: 'https://www.syntecho.com/ai-integration/chicago',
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

export default function AIIntegrationChicagoPage() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <AIIntegrationPage config={aiIntegrationCityPages.chicago} />
    </main>
  )
}
