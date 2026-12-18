import type { Metadata } from 'next'
import { EnergySoftwareDevelopmentPage } from '@/components/energy-software-development/energy-software-development-page'
import { energyCityPages } from '@/lib/energy-software-development-document-content'

import { ogImage } from '@/lib/og'
const faqs = energyCityPages.cleveland.faq.items

export const metadata: Metadata = {
  alternates: {
    canonical: '/energy-software-development/cleveland',
  },
  title: 'Custom Energy Management Software Development in Cleveland | Syntecho',
  description:
    "Transform how your business manages energy with Syntecho's custom software in Cleveland. Track consumption, optimize efficiency, and reduce energy costs.",
  openGraph: {
    images: ogImage('Custom Energy Management Software Development in Cleveland | Syntecho', '/energy-software-development/cleveland'),
    title: 'Custom Energy Management Software Development in Cleveland | Syntecho',
    description:
      "Transform how your business manages energy with Syntecho's custom software in Cleveland. Track consumption, optimize efficiency, and reduce energy costs.",
    type: 'website',
    url: 'https://www.syntecho.com/energy-software-development/cleveland',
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

export default function EnergySoftwareDevelopmentClevelandPage() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <EnergySoftwareDevelopmentPage config={energyCityPages.cleveland} />
    </main>
  )
}
