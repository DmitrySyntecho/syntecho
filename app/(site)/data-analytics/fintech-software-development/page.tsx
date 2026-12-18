import type { Metadata } from 'next'
import { DataAnalyticsPage } from '@/components/data-analytics/data-analytics-page'
import { dataAnalyticsIndustryPages } from '@/lib/data-analytics-document-content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/data-analytics/fintech-software-development',
  },
  title: 'Fintech Data Analytics Services in USA | Syntecho',
  description:
    'Custom data analytics for fintech companies. We build financial reporting dashboards, risk analytics tools & real-time transaction monitoring systems.',
  openGraph: {
    images: ogImage('Fintech Data Analytics Services in USA | Syntecho', '/data-analytics/fintech-software-development'),
    title: 'Fintech Data Analytics Services in USA | Syntecho',
    description:
      'Custom data analytics for fintech companies. We build financial reporting dashboards, risk analytics tools & real-time transaction monitoring systems.',
    type: 'website',
    url: 'https://www.syntecho.com/data-analytics/fintech-software-development',
  },
}

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: dataAnalyticsIndustryPages['fintech-software-development'].faq.items.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: faq.answer,
    },
  })),
}

export default function FintechDataAnalyticsPage() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <DataAnalyticsPage config={dataAnalyticsIndustryPages['fintech-software-development']} />
    </main>
  )
}
