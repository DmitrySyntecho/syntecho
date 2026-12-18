import type { Metadata } from 'next'
import { DataAnalyticsPage } from '@/components/data-analytics/data-analytics-page'
import { dataAnalyticsIndustryPages } from '@/lib/data-analytics-document-content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/data-analytics/logistics-software',
  },
  title: 'Logistics Data Analytics Services in USA | Syntecho',
  description:
    'Custom data analytics for logistics businesses. We build supply chain dashboards, route analytics & delivery performance reporting platforms.',
  openGraph: {
    images: ogImage('Logistics Data Analytics Services in USA | Syntecho', '/data-analytics/logistics-software'),
    title: 'Logistics Data Analytics Services in USA | Syntecho',
    description:
      'Custom data analytics for logistics businesses. We build supply chain dashboards, route analytics & delivery performance reporting platforms.',
    type: 'website',
    url: 'https://www.syntecho.com/data-analytics/logistics-software',
  },
}

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: dataAnalyticsIndustryPages['logistics-software'].faq.items.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: faq.answer,
    },
  })),
}

export default function LogisticsDataAnalyticsPage() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <DataAnalyticsPage config={dataAnalyticsIndustryPages['logistics-software']} />
    </main>
  )
}
