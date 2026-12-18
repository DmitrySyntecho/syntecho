import type { Metadata } from 'next'
import { DataAnalyticsPage } from '@/components/data-analytics/data-analytics-page'
import { dataAnalyticsMainFaqs, dataAnalyticsMainPageConfig } from '@/lib/data-analytics-document-content'
import { AreasWeServe } from '@/components/areas-we-serve'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/data-analytics',
  },
  title: 'Data Analytics Services Company in USA | Syntecho',
  description:
    "Transform your data into strategic insights with Syntecho's analytics services. Serving businesses across the USA, we help you make informed decisions.",
  openGraph: {
    images: ogImage('Data Analytics Services Company in USA | Syntecho', '/data-analytics'),
    title: 'Data Analytics Services Company in USA | Syntecho',
    description:
      "Transform your data into strategic insights with Syntecho's analytics services. Serving businesses across the USA, we help you make informed decisions.",
    type: 'website',
    url: 'https://www.syntecho.com/data-analytics',
  },
}

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: dataAnalyticsMainFaqs.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: faq.answer,
    },
  })),
}

const areasWeServeLocations = [
  { name: 'Chicago', href: '/data-analytics/chicago' },
  { name: 'Cleveland', href: '/data-analytics/cleveland' },
  { name: 'Dallas', href: '/data-analytics/dallas' },
  { name: 'Houston', href: '/data-analytics/houston' },
  { name: 'New York', href: '/data-analytics/new-york' },
  { name: 'Nashville', href: '/data-analytics/nashville' },
  { name: 'Orlando', href: '/data-analytics/orlando' },
  { name: 'Raleigh', href: '/data-analytics/raleigh' },
  { name: 'Tampa', href: '/data-analytics/tampa' },
  { name: 'West Palm Beach', href: '/data-analytics/west-palm-beach' },
]

export default function DataAnalyticsServicesPage() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <DataAnalyticsPage config={dataAnalyticsMainPageConfig} />
      <AreasWeServe
        locations={areasWeServeLocations}
        subtitle="Explore our data analytics services coverage across key U.S. markets"
      />
    </main>
  )
}
