import type { Metadata } from 'next'
import { AreasWeServe } from '@/components/areas-we-serve'
import { OffshoreSoftwareDevelopmentPage } from '@/components/offshore-software-development/offshore-software-development-page'
import { offshoreMainFaqs, offshoreMainPageConfig } from '@/lib/offshore-software-development-document-content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/offshore-software-development',
  },
  title: 'Offshore Software Development Company in USA | Syntecho',
  description:
    'Discover a trusted offshore software development company in the USA, delivering scalable solutions with expert engineering talent and seamless collaboration.',
  openGraph: {
    images: ogImage('Offshore Software Development Company in USA | Syntecho', '/offshore-software-development'),
    title: 'Offshore Software Development Company in USA | Syntecho',
    description:
      'Discover a trusted offshore software development company in the USA, delivering scalable solutions with expert engineering talent and seamless collaboration.',
    type: 'website',
    url: 'https://www.syntecho.com/offshore-software-development',
  },
}

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: offshoreMainFaqs.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: faq.answer,
    },
  })),
}

const areasWeServeLocations = [
  { name: 'Chicago', href: '/offshore-software-development/chicago' },
  { name: 'Cleveland', href: '/offshore-software-development/cleveland' },
  { name: 'Dallas', href: '/offshore-software-development/dallas' },
  { name: 'Houston', href: '/offshore-software-development/houston' },
  { name: 'New York', href: '/offshore-software-development/new-york' },
]

export default function OffshoreSoftwareDevelopmentMainPage() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <OffshoreSoftwareDevelopmentPage config={offshoreMainPageConfig} />
      <AreasWeServe
        locations={areasWeServeLocations}
        subtitle="Explore our offshore software development coverage across key U.S. markets"
      />
    </main>
  )
}
