import type { Metadata } from 'next'
import { EnergySoftwareDevelopmentPage } from '@/components/energy-software-development/energy-software-development-page'
import { energyCityPages } from '@/lib/energy-software-development-document-content'

import { ogImage } from '@/lib/og'
const faqs = energyCityPages['new-york'].faq.items

export const metadata: Metadata = {
  alternates: {
    canonical: '/energy-software-development/new-york',
  },
  title: 'Custom Energy Management Software Development in New York | Syntecho',
  description:
    "Transform how your business manages energy with Syntecho's custom software in New York. Track consumption, optimize efficiency, and reduce energy costs.",
  openGraph: {
    images: ogImage('Custom Energy Management Software Development in New York | Syntecho', '/energy-software-development/new-york'),
    title: 'Custom Energy Management Software Development in New York | Syntecho',
    description:
      "Transform how your business manages energy with Syntecho's custom software in New York. Track consumption, optimize efficiency, and reduce energy costs.",
    type: 'website',
    url: 'https://www.syntecho.com/energy-software-development/new-york',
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

export default function EnergySoftwareDevelopmentNewYorkPage() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <EnergySoftwareDevelopmentPage config={energyCityPages['new-york']} />
    </main>
  )
}
