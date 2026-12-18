import type { Metadata } from 'next'
import { AreasWeServe } from '@/components/areas-we-serve'
import { ITOutsourcingPage } from '@/components/it-outsourcing/it-outsourcing-page'
import { itOutsourcingMainFaqs, itOutsourcingMainPageConfig } from '@/lib/it-outsourcing-document-content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/it-outsourcing',
  },
  title: 'IT Outsourcing Company in USA | Syntecho',
  description:
    "Transform your IT operations with Syntecho's outsourcing services in the USA. Partner with dedicated teams and managed IT support to drive business growth.",
  openGraph: {
    images: ogImage('IT Outsourcing Company in USA | Syntecho', '/it-outsourcing'),
    title: 'IT Outsourcing Company in USA | Syntecho',
    description:
      "Transform your IT operations with Syntecho's outsourcing services in the USA. Partner with dedicated teams and managed IT support to drive business growth.",
    type: 'website',
    url: 'https://www.syntecho.com/it-outsourcing',
  },
}

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: itOutsourcingMainFaqs.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: faq.answer,
    },
  })),
}

const areasWeServeLocations = [
  { name: 'Chicago', href: '/it-outsourcing/chicago' },
  { name: 'Cleveland', href: '/it-outsourcing/cleveland' },
  { name: 'Houston', href: '/it-outsourcing/houston' },
  { name: 'New York', href: '/it-outsourcing/new-york' },
  { name: 'Nashville', href: '/it-outsourcing/nashville' },
  { name: 'Orlando', href: '/it-outsourcing/orlando' },
  { name: 'Raleigh', href: '/it-outsourcing/raleigh' },
  { name: 'Tampa', href: '/it-outsourcing/tampa' },
  { name: 'West Palm Beach', href: '/it-outsourcing/west-palm-beach' },
]

export default function ITOutsourcingMainPage() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <ITOutsourcingPage config={itOutsourcingMainPageConfig} />
      <AreasWeServe
        locations={areasWeServeLocations}
        subtitle="Explore our IT outsourcing coverage across key U.S. markets"
      />
    </main>
  )
}
