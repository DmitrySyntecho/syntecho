import type { Metadata } from 'next'
import { RealEstateSoftwareDevelopmentPage } from '@/components/real-estate-software-development/real-estate-software-development-page'
import { realEstateCityPages } from '@/lib/real-estate-software-development-document-content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/real-estate-software-development/orlando',
  },
  title: 'Real Estate Software Development Company in Orlando | Syntecho',
  description: "Transform your real estate business with Syntecho's custom software in Orlando, built to streamline listings, client management, and transaction workflows.",
  keywords: 'real estate software development compa in orlando, real estate software development compa in orlando orlando, software development orlando',
  openGraph: {
    images: ogImage('Real Estate Software Development Compa in Orlando | Syntecho', '/real-estate-software-development/orlando'),
    title: 'Real Estate Software Development Compa in Orlando | Syntecho',
    description: 'Syntecho is a Orlando-based trusted real estate software development company offering custom property management, CRM, and real estate platform solutions.',
    type: 'website',
    url: 'https://www.syntecho.com/real-estate-software-development/orlando',
  },
}

const faqs = realEstateCityPages.orlando.faq.items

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

export default function RealEstateSoftwareDevelopmentOrlandoPage() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <RealEstateSoftwareDevelopmentPage config={realEstateCityPages.orlando} />
    </main>
  )
}
