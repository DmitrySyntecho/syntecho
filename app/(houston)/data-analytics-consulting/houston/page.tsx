import type { Metadata } from 'next'
import { DataAnalyticsPage } from '@/components/data-analytics/data-analytics-page'
import { dataAnalyticsConsultingCityPages } from '@/lib/data-analytics-consulting-document-content'

import { ogImage } from '@/lib/og'
const faqs = dataAnalyticsConsultingCityPages.houston.faq.items

export const metadata: Metadata = {
  alternates: {
    canonical: '/data-analytics-consulting/houston',
  },
  title: 'Data Analytics Consulting firm in Houston | Syntecho',
  description:
    "Transform your data into strategic insights with Syntecho's analytics consulting in Houston. We help you make smarter, faster business decisions.",
  openGraph: {
    images: ogImage('Data Analytics Consulting firm in Houston | Syntecho', '/data-analytics-consulting/houston'),
    title: 'Data Analytics Consulting firm in Houston | Syntecho',
    description:
      "Transform your data into strategic insights with Syntecho's analytics consulting in Houston. We help you make smarter, faster business decisions.",
    type: 'website',
    url: 'https://www.syntecho.com/data-analytics-consulting/houston',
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

export default function DataAnalyticsConsultingHoustonPage() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <DataAnalyticsPage config={dataAnalyticsConsultingCityPages.houston} />
    </main>
  )
}
