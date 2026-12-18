import type { Metadata } from 'next'
import { InsuranceSoftwareDevelopmentPage } from '@/components/insurance-software-development/insurance-software-development-page'
import { insuranceCityPages } from '@/lib/insurance-software-development-document-content'

import { ogImage } from '@/lib/og'
const faqs = insuranceCityPages.dallas.faq.items

export const metadata: Metadata = {
  alternates: {
    canonical: '/insurance-software-development/dallas',
  },
  title: 'Insurance Software Development Company in Dallas | Syntecho',
  description:
    'Partner with Syntecho for insurance software in Dallas. We help carriers and brokers automate underwriting, claims, and deliver better client experiences.',
  openGraph: {
    images: ogImage('Insurance Software Development Company in Dallas | Syntecho', '/insurance-software-development/dallas'),
    title: 'Insurance Software Development Company in Dallas | Syntecho',
    description:
      'Partner with Syntecho for insurance software in Dallas. We help carriers and brokers automate underwriting, claims, and deliver better client experiences.',
    type: 'website',
    url: 'https://www.syntecho.com/insurance-software-development/dallas',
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

export default function InsuranceSoftwareDevelopmentDallasPage() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <InsuranceSoftwareDevelopmentPage config={insuranceCityPages.dallas} />
    </main>
  )
}
