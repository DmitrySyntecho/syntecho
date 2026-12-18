import type { Metadata } from 'next'
import { AreasWeServe } from '@/components/areas-we-serve'
import { InsuranceSoftwareDevelopmentPage } from '@/components/insurance-software-development/insurance-software-development-page'
import {
  insuranceMainFaqs,
  insuranceMainPageConfig,
} from '@/lib/insurance-software-development-document-content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/insurance-software-development',
  },
  title: 'Insurance Software Development Company in USA | Syntecho',
  description:
    'Partner with Syntecho for insurance software in the USA. We help carriers and brokers automate underwriting, claims, and deliver better client experiences.',
  openGraph: {
    images: ogImage('Insurance Software Development Company in USA | Syntecho', '/insurance-software-development'),
    title: 'Insurance Software Development Company in USA | Syntecho',
    description:
      'Partner with Syntecho for insurance software in the USA. We help carriers and brokers automate underwriting, claims, and deliver better client experiences.',
    type: 'website',
    url: 'https://www.syntecho.com/insurance-software-development',
  },
}

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: insuranceMainFaqs.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: faq.answer,
    },
  })),
}

const areasWeServeLocations = [
  { name: 'Chicago', href: '/insurance-software-development/chicago' },
  { name: 'Cleveland', href: '/insurance-software-development/cleveland' },
  { name: 'Dallas', href: '/insurance-software-development/dallas' },
  { name: 'Houston', href: '/insurance-software-development/houston' },
  { name: 'New York', href: '/insurance-software-development/new-york' },
]

export default function InsuranceSoftwareDevelopmentMainPage() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <InsuranceSoftwareDevelopmentPage config={insuranceMainPageConfig} />
      <AreasWeServe
        locations={areasWeServeLocations}
        subtitle="Explore our insurance software development coverage across key U.S. markets"
      />
    </main>
  )
}
