import type { Metadata } from 'next'
import { AIAgentDevelopmentPage } from '@/components/ai-agent-development/ai-agent-development-page'
import { aiAgentDevelopmentCityPages } from '@/lib/ai-agent-development-document-content'

import { ogImage } from '@/lib/og'
const faqs = aiAgentDevelopmentCityPages['new-york'].faq.items

export const metadata: Metadata = {
  alternates: {
    canonical: '/ai-agent-development/new-york',
  },
  title: 'Ai Agent Development Company in New York | Syntecho',
  description:
    'Partner with Syntecho for AI agent development in New York, building autonomous systems that automate complex processes and elevate business performance.',
  openGraph: {
    images: ogImage('Ai Agent Development Company in New York | Syntecho', '/ai-agent-development/new-york'),
    title: 'Ai Agent Development Company in New York | Syntecho',
    description:
      'Partner with Syntecho for AI agent development in New York, building autonomous systems that automate complex processes and elevate business performance.',
    type: 'website',
    url: 'https://www.syntecho.com/ai-agent-development/new-york',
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

export default function AIAgentDevelopmentNewYorkPage() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <AIAgentDevelopmentPage config={aiAgentDevelopmentCityPages['new-york']} />
    </main>
  )
}
