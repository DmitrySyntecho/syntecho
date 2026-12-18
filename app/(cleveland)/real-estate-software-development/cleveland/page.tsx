import type { Metadata } from 'next'
import { RealEstateSoftwareDevelopmentPage } from '@/components/real-estate-software-development/real-estate-software-development-page'
import { realEstateCityPages } from '@/lib/real-estate-software-development-document-content'

import { ogImage } from '@/lib/og'
const faqs = realEstateCityPages.cleveland.faq.items

export const metadata: Metadata = {
  alternates: {
    canonical: '/real-estate-software-development/cleveland',
  },
  title: 'Real Estate Software Development Company in Cleveland | Syntecho',
  description:
    "Transform your real estate business with Syntecho's custom software in Cleveland, built to streamline listings, client management, and transaction workflows.",
  openGraph: {
    images: ogImage('Real Estate Software Development Company in Cleveland | Syntecho', '/real-estate-software-development/cleveland'),
    title: 'Real Estate Software Development Company in Cleveland | Syntecho',
    description:
      "Transform your real estate business with Syntecho's custom software in Cleveland, built to streamline listings, client management, and transaction workflows.",
    type: 'website',
    url: 'https://www.syntecho.com/real-estate-software-development/cleveland',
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

export default function RealEstateSoftwareDevelopmentClevelandPage() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <RealEstateSoftwareDevelopmentPage config={realEstateCityPages.cleveland} />
    </main>
  )
}
