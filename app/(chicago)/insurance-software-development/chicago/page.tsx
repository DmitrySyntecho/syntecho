import type { Metadata } from 'next'
import { InsuranceSoftwareDevelopmentPage } from '@/components/insurance-software-development/insurance-software-development-page'
import { insuranceCityPages } from '@/lib/insurance-software-development-document-content'

import { ogImage } from '@/lib/og'
const faqs = insuranceCityPages.chicago.faq.items

export const metadata: Metadata = {
  alternates: {
    canonical: '/insurance-software-development/chicago',
  },
  title: 'Insurance Software Development Company in New York',
  description:
    'Partner with Syntecho for insurance software in Chicago. We help carriers and brokers automate underwriting, claims, and deliver better client experiences.',
  openGraph: {
    images: ogImage('Insurance Software Development Company in New York', '/insurance-software-development/chicago'),
    title: 'Insurance Software Development Company in New York',
    description:
      'Partner with Syntecho for insurance software in Chicago. We help carriers and brokers automate underwriting, claims, and deliver better client experiences.',
    type: 'website',
    url: 'https://www.syntecho.com/insurance-software-development/chicago',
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

export default function InsuranceSoftwareDevelopmentChicagoPage() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <InsuranceSoftwareDevelopmentPage config={insuranceCityPages.chicago} />
    </main>
  )
}
