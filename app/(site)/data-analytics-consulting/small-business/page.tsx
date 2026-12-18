import type { Metadata } from 'next'
import { DataAnalyticsPage } from '@/components/data-analytics/data-analytics-page'
import {
  dataAnalyticsConsultingSmallBusinessFaqs,
  dataAnalyticsConsultingSmallBusinessPageConfig,
} from '@/lib/data-analytics-consulting-document-content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/data-analytics-consulting/small-business',
  },
  title: 'Data Analytics Consulting for Small Business in USA | Syntecho',
  description:
    'Data analytics consulting for small businesses. We set up data infrastructure, build reporting dashboards & turn raw data into clear growth decisions.',
  openGraph: {
    images: ogImage('Data Analytics Consulting for Small Business in USA | Syntecho', '/data-analytics-consulting/small-business'),
    title: 'Data Analytics Consulting for Small Business in USA | Syntecho',
    description:
      'Data analytics consulting for small businesses. We set up data infrastructure, build reporting dashboards & turn raw data into clear growth decisions.',
    type: 'website',
    url: 'https://www.syntecho.com/data-analytics-consulting/small-business',
  },
}

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: dataAnalyticsConsultingSmallBusinessFaqs.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: faq.answer,
    },
  })),
}

export default function DataAnalyticsConsultingSmallBusinessPage() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <DataAnalyticsPage config={dataAnalyticsConsultingSmallBusinessPageConfig} />
    </main>
  )
}
