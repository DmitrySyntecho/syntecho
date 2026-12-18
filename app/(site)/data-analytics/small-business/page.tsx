import type { Metadata } from 'next'
import { DataAnalyticsPage } from '@/components/data-analytics/data-analytics-page'
import { dataAnalyticsIndustryPages } from '@/lib/data-analytics-document-content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/data-analytics/small-business',
  },
  title: 'Data Analytics for Small Business in USA | Syntecho',
  description:
    'Custom data analytics solutions for small businesses. We build affordable dashboards, reporting tools & BI platforms to help you make smarter decisions.',
  openGraph: {
    images: ogImage('Data Analytics for Small Business in USA | Syntecho', '/data-analytics/small-business'),
    title: 'Data Analytics for Small Business in USA | Syntecho',
    description:
      'Custom data analytics solutions for small businesses. We build affordable dashboards, reporting tools & BI platforms to help you make smarter decisions.',
    type: 'website',
    url: 'https://www.syntecho.com/data-analytics/small-business',
  },
}

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: dataAnalyticsIndustryPages['small-business'].faq.items.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: faq.answer,
    },
  })),
}

export default function SmallBusinessDataAnalyticsPage() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <DataAnalyticsPage config={dataAnalyticsIndustryPages['small-business']} />
    </main>
  )
}
