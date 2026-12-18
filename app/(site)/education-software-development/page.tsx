import type { Metadata } from 'next'
import { AreasWeServe } from '@/components/areas-we-serve'
import { EducationSoftwareDevelopmentPage } from '@/components/education-software-development/education-software-development-page'
import {
  educationMainFaqs,
  educationMainPageConfig,
} from '@/lib/education-software-development-document-content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/education-software-development',
  },
  title: 'Education Software Development Company in USA | Syntecho',
  description:
    'Partner with Syntecho, a trusted education software company in the USA. We build digital learning platforms for schools, universities, and EdTech innovators.',
  openGraph: {
    images: ogImage('Education Software Development Company in USA | Syntecho', '/education-software-development'),
    title: 'Education Software Development Company in USA | Syntecho',
    description:
      'Partner with Syntecho, a trusted education software company in the USA. We build digital learning platforms for schools, universities, and EdTech innovators.',
    type: 'website',
    url: 'https://www.syntecho.com/education-software-development',
  },
}

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: educationMainFaqs.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: faq.answer,
    },
  })),
}

const areasWeServeLocations = [
  { name: 'Chicago', href: '/education-software-development/chicago' },
  { name: 'Cleveland', href: '/education-software-development/cleveland' },
  { name: 'Dallas', href: '/education-software-development/dallas' },
  { name: 'Houston', href: '/education-software-development/houston' },
  { name: 'New York', href: '/education-software-development/new-york' },
]

export default function EducationSoftwarePage() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <EducationSoftwareDevelopmentPage config={educationMainPageConfig} />
      <AreasWeServe
        locations={areasWeServeLocations}
        subtitle="Explore our education software development coverage across key U.S. markets"
      />
    </main>
  )
}
