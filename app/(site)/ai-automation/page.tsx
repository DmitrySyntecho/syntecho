import type { Metadata } from 'next'
import { AIAutomationPage } from '@/components/ai-automation/ai-automation-page'
import {
  aiAutomationMainFaqs,
  aiAutomationMainPageConfig,
} from '@/lib/ai-automation-document-content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/ai-automation',
  },
  title: 'Ai Automation Services in USA | Syntecho',
  description:
    "Transform your workflows with Syntecho's AI automation in the USA. We help organizations automate tasks, streamline operations, and improve efficiency.",
  openGraph: {
    images: ogImage('Ai Automation Services in USA | Syntecho', '/ai-automation'),
    title: 'Ai Automation Services in USA | Syntecho',
    description:
      "Transform your workflows with Syntecho's AI automation in the USA. We help organizations automate tasks, streamline operations, and improve efficiency.",
    type: 'website',
    url: 'https://www.syntecho.com/ai-automation',
  },
}

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: aiAutomationMainFaqs.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: faq.answer,
    },
  })),
}

export default function AIAutomationPageRoute() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <AIAutomationPage config={aiAutomationMainPageConfig} />
    </main>
  )
}
