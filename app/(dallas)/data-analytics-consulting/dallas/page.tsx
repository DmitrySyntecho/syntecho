import type { Metadata } from 'next'
import { DataAnalyticsPage } from '@/components/data-analytics/data-analytics-page'
import { dataAnalyticsConsultingCityPages } from '@/lib/data-analytics-consulting-document-content'

import { ogImage } from '@/lib/og'
const faqs = dataAnalyticsConsultingCityPages.dallas.faq.items

export const metadata: Metadata = {
  alternates: {
    canonical: '/data-analytics-consulting/dallas',
  },
  title: 'Data Analytics Consulting firm in Dallas | Syntecho',
  description:
    "Transform your data into strategic insights with Syntecho's analytics consulting in Dallas. We help you make smarter, faster business decisions.",
  openGraph: {
    images: ogImage('Data Analytics Consulting firm in Dallas | Syntecho', '/data-analytics-consulting/dallas'),
    title: 'Data Analytics Consulting firm in Dallas | Syntecho',
    description:
      "Transform your data into strategic insights with Syntecho's analytics consulting in Dallas. We help you make smarter, faster business decisions.",
    type: 'website',
    url: 'https://www.syntecho.com/data-analytics-consulting/dallas',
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

export default function DataAnalyticsConsultingDallasPage() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <DataAnalyticsPage config={dataAnalyticsConsultingCityPages.dallas} />
    </main>
  )
}
