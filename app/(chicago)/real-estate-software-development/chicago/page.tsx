import type { Metadata } from 'next'
import { RealEstateSoftwareDevelopmentPage } from '@/components/real-estate-software-development/real-estate-software-development-page'
import { realEstateCityPages } from '@/lib/real-estate-software-development-document-content'

import { ogImage } from '@/lib/og'
const faqs = realEstateCityPages.chicago.faq.items

export const metadata: Metadata = {
  alternates: {
    canonical: '/real-estate-software-development/chicago',
  },
  title: 'Real Estate Software Development Company  in Chicago| Syntecho',
  description:
    "Transform your real estate business with Syntecho's custom software in Chicago, built to streamline listings, client management, and transaction workflows.",
  openGraph: {
    images: ogImage('Real Estate Software Development Company  in Chicago| Syntecho', '/real-estate-software-development/chicago'),
    title: 'Real Estate Software Development Company  in Chicago| Syntecho',
    description:
      "Transform your real estate business with Syntecho's custom software in Chicago, built to streamline listings, client management, and transaction workflows.",
    type: 'website',
    url: 'https://www.syntecho.com/real-estate-software-development/chicago',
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

export default function RealEstateSoftwareDevelopmentChicagoPage() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <RealEstateSoftwareDevelopmentPage config={realEstateCityPages.chicago} />
    </main>
  )
}
