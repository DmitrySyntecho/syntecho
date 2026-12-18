import type { Metadata } from 'next'
import { RealEstateSoftwareDevelopmentPage } from '@/components/real-estate-software-development/real-estate-software-development-page'
import { realEstateCityPages } from '@/lib/real-estate-software-development-document-content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/real-estate-software-development/west-palm-beach',
  },
  title: 'Real Estate Software Development Company in West Palm Beach | Syntecho',
  description: "Transform your real estate business with Syntecho's custom software in West Palm Beach, built to streamline listings, client management, and transaction...",
  keywords: 'real estate software development co in west palm beach, real estate software development co in west palm beach west palm beach, software development west palm beach',
  openGraph: {
    images: ogImage('Real Estate Software Development Co in West Palm Beach | Syntecho', '/real-estate-software-development/west-palm-beach'),
    title: 'Real Estate Software Development Co in West Palm Beach | Syntecho',
    description: 'Syntecho is a trusted real estate software development company offering custom property management, CRM, and real estate platform solutions.',
    type: 'website',
    url: 'https://www.syntecho.com/real-estate-software-development/west-palm-beach',
  },
}

const faqs = realEstateCityPages['west-palm-beach'].faq.items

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

export default function RealEstateSoftwareDevelopmentWestPalmBeachPage() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <RealEstateSoftwareDevelopmentPage config={realEstateCityPages['west-palm-beach']} />
    </main>
  )
}
