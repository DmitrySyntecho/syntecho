import type { Metadata } from 'next'
import { DataAnalyticsPage } from '@/components/data-analytics/data-analytics-page'
import { dataAnalyticsCityPages } from '@/lib/data-analytics-document-content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/data-analytics/houston',
  },
  title: 'Data Analytics Services Company in Houston | Syntecho',
  description:
    "Transform your data into strategic insights with Syntecho's analytics services. Serving businesses across the Houston, we help you make informed decisions.",
  openGraph: {
    images: ogImage('Data Analytics Services Company in Houston | Syntecho', '/data-analytics/houston'),
    title: 'Data Analytics Services Company in Houston | Syntecho',
    description:
      "Transform your data into strategic insights with Syntecho's analytics services. Serving businesses across the Houston, we help you make informed decisions.",
    type: 'website',
    url: 'https://www.syntecho.com/data-analytics/houston',
  },
}

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: dataAnalyticsCityPages.houston.faq.items.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: faq.answer,
    },
  })),
}

export default function DataAnalyticsHoustonPage() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <DataAnalyticsPage config={dataAnalyticsCityPages.houston} />
    </main>
  )
}
