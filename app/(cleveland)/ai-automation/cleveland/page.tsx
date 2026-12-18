import type { Metadata } from 'next'
import { AIAutomationPage } from '@/components/ai-automation/ai-automation-page'
import { aiAutomationCityPages } from '@/lib/ai-automation-document-content'

import { ogImage } from '@/lib/og'
const faqs = aiAutomationCityPages.cleveland.faq.items

export const metadata: Metadata = {
  alternates: {
    canonical: '/ai-automation/cleveland',
  },
  title: 'Ai Automation Services in Cleveland | Syntecho',
  description:
    "Transform your workflows with Syntecho's AI automation in Cleveland. We help organizations automate tasks, streamline operations, and improve efficiency.",
  openGraph: {
    images: ogImage('Ai Automation Services in Cleveland | Syntecho', '/ai-automation/cleveland'),
    title: 'Ai Automation Services in Cleveland | Syntecho',
    description:
      "Transform your workflows with Syntecho's AI automation in Cleveland. We help organizations automate tasks, streamline operations, and improve efficiency.",
    type: 'website',
    url: 'https://www.syntecho.com/ai-automation/cleveland',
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

export default function AIAutomationClevelandPage() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <AIAutomationPage config={aiAutomationCityPages.cleveland} />
    </main>
  )
}
