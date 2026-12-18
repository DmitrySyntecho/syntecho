import type { Metadata } from 'next'
import { AIAgentDevelopmentPage } from '@/components/ai-agent-development/ai-agent-development-page'
import { aiAgentDevelopmentCityPages } from '@/lib/ai-agent-development-document-content'

import { ogImage } from '@/lib/og'
const faqs = aiAgentDevelopmentCityPages.dallas.faq.items

export const metadata: Metadata = {
  alternates: {
    canonical: '/ai-agent-development/dallas',
  },
  title: 'Ai Agent Development Company in Dallas | Syntecho',
  description:
    'Partner with Syntecho for AI agent development in Dallas, building autonomous systems that automate complex processes and elevate business performance.',
  openGraph: {
    images: ogImage('Ai Agent Development Company in Dallas | Syntecho', '/ai-agent-development/dallas'),
    title: 'Ai Agent Development Company in Dallas | Syntecho',
    description:
      'Partner with Syntecho for AI agent development in Dallas, building autonomous systems that automate complex processes and elevate business performance.',
    type: 'website',
    url: 'https://www.syntecho.com/ai-agent-development/dallas',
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

export default function AIAgentDevelopmentDallasPage() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <AIAgentDevelopmentPage config={aiAgentDevelopmentCityPages.dallas} />
    </main>
  )
}
