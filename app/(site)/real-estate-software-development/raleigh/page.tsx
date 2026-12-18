import type { Metadata } from 'next'
import { RealEstateSoftwareDevelopmentPage } from '@/components/real-estate-software-development/real-estate-software-development-page'
import { realEstateCityPages } from '@/lib/real-estate-software-development-document-content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/real-estate-software-development/raleigh',
  },
  title: 'Real Estate Software Development Company in Raleigh | Syntecho',
  description: "Transform your real estate business with Syntecho's custom software in Raleigh, built to streamline listings, client management, and transaction workflows.",
  keywords: 'real estate software development compa in raleigh, real estate software development compa in raleigh raleigh, software development raleigh',
  openGraph: {
    images: ogImage('Real Estate Software Development Compa in Raleigh | Syntecho', '/real-estate-software-development/raleigh'),
    title: 'Real Estate Software Development Compa in Raleigh | Syntecho',
    description: 'Syntecho is a Raleigh-based trusted real estate software development company offering custom property management, CRM, and real estate platform solutions.',
    type: 'website',
    url: 'https://www.syntecho.com/real-estate-software-development/raleigh',
  },
}

const faqs = realEstateCityPages.raleigh.faq.items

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

export default function RealEstateSoftwareDevelopmentRaleighPage() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <RealEstateSoftwareDevelopmentPage config={realEstateCityPages.raleigh} />
    </main>
  )
}
