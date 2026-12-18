import type { Metadata } from 'next'
import { RealEstateSoftwareDevelopmentPage } from '@/components/real-estate-software-development/real-estate-software-development-page'
import { realEstateCityPages } from '@/lib/real-estate-software-development-document-content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/real-estate-software-development/tampa',
  },
  title: 'Real Estate Software Development Company in Tampa | Syntecho',
  description: "Transform your real estate business with Syntecho's custom software in Tampa, built to streamline listings, client management, and transaction workflows.",
  keywords: 'real estate software development company in tampa, real estate software development company in tampa tampa, software development tampa',
  openGraph: {
    images: ogImage('Real Estate Software Development Company in Tampa | Syntecho', '/real-estate-software-development/tampa'),
    title: 'Real Estate Software Development Company in Tampa | Syntecho',
    description: 'Syntecho is a Tampa-based trusted real estate software development company offering custom property management, CRM, and real estate platform solutions.',
    type: 'website',
    url: 'https://www.syntecho.com/real-estate-software-development/tampa',
  },
}

const faqs = realEstateCityPages.tampa.faq.items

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

export default function RealEstateSoftwareDevelopmentTampaPage() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <RealEstateSoftwareDevelopmentPage config={realEstateCityPages.tampa} />
    </main>
  )
}
