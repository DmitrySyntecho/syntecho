import type { Metadata } from 'next'
import { DataAnalyticsPage } from '@/components/data-analytics/data-analytics-page'
import { dataAnalyticsIndustryPages } from '@/lib/data-analytics-document-content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/data-analytics/real-estate-software',
  },
  title: 'Real Estate Data Analytics Services in USA | Syntecho',
  description:
    'Custom data analytics solutions for real estate companies. We develop market trend analysis, property performance dashboards & predictive analytics tools.',
  openGraph: {
    images: ogImage('Real Estate Data Analytics Services in USA | Syntecho', '/data-analytics/real-estate-software'),
    title: 'Real Estate Data Analytics Services in USA | Syntecho',
    description:
      'Custom data analytics solutions for real estate companies. We develop market trend analysis, property performance dashboards & predictive analytics tools.',
    type: 'website',
    url: 'https://www.syntecho.com/data-analytics/real-estate-software',
  },
}

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: dataAnalyticsIndustryPages['real-estate-software'].faq.items.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: faq.answer,
    },
  })),
}

export default function RealEstateDataAnalyticsPage() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <DataAnalyticsPage config={dataAnalyticsIndustryPages['real-estate-software']} />
    </main>
  )
}
