import type { Metadata } from 'next'
import { AIAgentDevelopmentPage } from '@/components/ai-agent-development/ai-agent-development-page'
import { aiAgentDevelopmentCityPages } from '@/lib/ai-agent-development-document-content'

import { ogImage } from '@/lib/og'
const faqs = aiAgentDevelopmentCityPages.chicago.faq.items

export const metadata: Metadata = {
  alternates: {
    canonical: '/ai-agent-development/chicago',
  },
  title: 'Ai Agent Development Company in Chicago | Syntecho',
  description:
    'Partner with Syntecho for AI agent development in Chicago, building autonomous systems that automate complex processes and elevate business performance.',
  openGraph: {
    images: ogImage('Ai Agent Development Company in Chicago | Syntecho', '/ai-agent-development/chicago'),
    title: 'Ai Agent Development Company in Chicago | Syntecho',
    description:
      'Partner with Syntecho for AI agent development in Chicago, building autonomous systems that automate complex processes and elevate business performance.',
    type: 'website',
    url: 'https://www.syntecho.com/ai-agent-development/chicago',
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

export default function AIAgentDevelopmentChicagoPage() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <AIAgentDevelopmentPage config={aiAgentDevelopmentCityPages.chicago} />
    </main>
  )
}
