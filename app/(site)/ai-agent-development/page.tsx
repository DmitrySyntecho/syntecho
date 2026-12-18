import type { Metadata } from 'next'
import { AIAgentDevelopmentPage } from '@/components/ai-agent-development/ai-agent-development-page'
import {
  aiAgentDevelopmentMainFaqs,
  aiAgentDevelopmentMainPageConfig,
} from '@/lib/ai-agent-development-document-content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/ai-agent-development',
  },
  title: 'Ai Agent Development Company in USA | Syntecho',
  description:
    'Partner with Syntecho for AI agent development in the USA, building autonomous systems that automate complex processes and elevate business performance.',
  openGraph: {
    images: ogImage('Ai Agent Development Company in USA | Syntecho', '/ai-agent-development'),
    title: 'Ai Agent Development Company in USA | Syntecho',
    description:
      'Partner with Syntecho for AI agent development in the USA, building autonomous systems that automate complex processes and elevate business performance.',
    type: 'website',
    url: 'https://www.syntecho.com/ai-agent-development',
  },
}

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: aiAgentDevelopmentMainFaqs.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: faq.answer,
    },
  })),
}

export default function AIAgentDevelopmentPageRoute() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <AIAgentDevelopmentPage config={aiAgentDevelopmentMainPageConfig} />
    </main>
  )
}
