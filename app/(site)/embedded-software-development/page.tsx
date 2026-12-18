import type { Metadata } from 'next'
import { AreasWeServe } from '@/components/areas-we-serve'
import { EmbeddedSoftwareDevelopmentPage } from '@/components/embedded-software-development/embedded-software-development-page'
import {
  embeddedMainFaqs,
  embeddedMainPageConfig,
} from '@/lib/embedded-software-development-document-content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/embedded-software-development',
  },
  title: 'Embedded Software Development Company in USA | Syntecho',
  description:
    'Discover precision-engineered embedded software development in the USA with Syntecho, delivering expert firmware and IoT solutions for connected hardware.',
  openGraph: {
    images: ogImage('Embedded Software Development Company in USA | Syntecho', '/embedded-software-development'),
    title: 'Embedded Software Development Company in USA | Syntecho',
    description:
      'Discover precision-engineered embedded software development in the USA with Syntecho, delivering expert firmware and IoT solutions for connected hardware.',
    type: 'website',
    url: 'https://www.syntecho.com/embedded-software-development',
  },
}

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: embeddedMainFaqs.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: faq.answer,
    },
  })),
}

const areasWeServeLocations = [
  { name: 'Chicago', href: '/embedded-software-development/chicago' },
  { name: 'Cleveland', href: '/embedded-software-development/cleveland' },
  { name: 'Dallas', href: '/embedded-software-development/dallas' },
  { name: 'Houston', href: '/embedded-software-development/houston' },
  { name: 'New York', href: '/embedded-software-development/new-york' },
]

export default function EmbeddedSoftwareDevPage() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <EmbeddedSoftwareDevelopmentPage config={embeddedMainPageConfig} />
      <AreasWeServe
        locations={areasWeServeLocations}
        subtitle="Explore our embedded software development coverage across key U.S. markets"
      />
    </main>
  )
}
