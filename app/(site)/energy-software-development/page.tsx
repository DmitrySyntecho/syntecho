import type { Metadata } from 'next'
import { AreasWeServe } from '@/components/areas-we-serve'
import { EnergySoftwareDevelopmentPage } from '@/components/energy-software-development/energy-software-development-page'
import {
  energyMainFaqs,
  energyMainPageConfig,
} from '@/lib/energy-software-development-document-content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/energy-software-development',
  },
  title: 'Custom Energy Management Software Development in USA | Syntecho',
  description:
    "Transform how your business manages energy with Syntecho's custom software in the USA. Track consumption, optimize efficiency, and reduce energy costs.",
  openGraph: {
    images: ogImage('Custom Energy Management Software Development in USA | Syntecho', '/energy-software-development'),
    title: 'Custom Energy Management Software Development in USA | Syntecho',
    description:
      "Transform how your business manages energy with Syntecho's custom software in the USA. Track consumption, optimize efficiency, and reduce energy costs.",
    type: 'website',
    url: 'https://www.syntecho.com/energy-software-development',
  },
}

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: energyMainFaqs.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: faq.answer,
    },
  })),
}

const areasWeServeLocations = [
  { name: 'Chicago', href: '/energy-software-development/chicago' },
  { name: 'Cleveland', href: '/energy-software-development/cleveland' },
  { name: 'Dallas', href: '/energy-software-development/dallas' },
  { name: 'Houston', href: '/energy-software-development/houston' },
  { name: 'New York', href: '/energy-software-development/new-york' },
]

export default function EnergySoftwarePage() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <EnergySoftwareDevelopmentPage config={energyMainPageConfig} />
      <AreasWeServe
        locations={areasWeServeLocations}
        subtitle="Explore our energy software development coverage across key U.S. markets"
      />
    </main>
  )
}
