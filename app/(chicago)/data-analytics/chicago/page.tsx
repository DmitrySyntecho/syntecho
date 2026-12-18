import type { Metadata } from 'next'
import { DataAnalyticsPage } from '@/components/data-analytics/data-analytics-page'
import { dataAnalyticsChicagoFaqs, dataAnalyticsCityPages } from '@/lib/data-analytics-document-content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/data-analytics/chicago',
  },
  title: 'Data Analytics Services Company in Chicago | Syntecho',
  description:
    "Transform your data into strategic insights with Syntecho's analytics services. Serving businesses across the Chicago, we help you make informed decisions.",
  openGraph: {
    images: ogImage('Data Analytics Services Company in Chicago | Syntecho', '/data-analytics/chicago'),
    title: 'Data Analytics Services Company in Chicago | Syntecho',
    description:
      "Transform your data into strategic insights with Syntecho's analytics services. Serving businesses across the Chicago, we help you make informed decisions.",
    type: 'website',
    url: 'https://www.syntecho.com/data-analytics/chicago',
  },
}

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: dataAnalyticsChicagoFaqs.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: faq.answer,
    },
  })),
}

export default function DataAnalyticsChicagoPage() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <DataAnalyticsPage config={dataAnalyticsCityPages.chicago} />
    </main>
  )
}
