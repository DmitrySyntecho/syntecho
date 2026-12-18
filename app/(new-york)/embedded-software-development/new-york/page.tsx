import type { Metadata } from 'next'
import { EmbeddedSoftwareDevelopmentPage } from '@/components/embedded-software-development/embedded-software-development-page'
import { embeddedCityPages } from '@/lib/embedded-software-development-document-content'

import { ogImage } from '@/lib/og'
const faqs = embeddedCityPages['new-york'].faq.items

export const metadata: Metadata = {
  alternates: {
    canonical: '/embedded-software-development/new-york',
  },
  title: 'Embedded Software Development Company in New York | Syntecho',
  description:
    'Discover precision-engineered embedded software development in New York with Syntecho, delivering expert firmware and IoT solutions for connected hardware.',
  openGraph: {
    images: ogImage('Embedded Software Development Company in New York | Syntecho', '/embedded-software-development/new-york'),
    title: 'Embedded Software Development Company in New York | Syntecho',
    description:
      'Discover precision-engineered embedded software development in New York with Syntecho, delivering expert firmware and IoT solutions for connected hardware.',
    type: 'website',
    url: 'https://www.syntecho.com/embedded-software-development/new-york',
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

export default function EmbeddedSoftwareDevelopmentNewYorkPage() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <EmbeddedSoftwareDevelopmentPage config={embeddedCityPages['new-york']} />
    </main>
  )
}
