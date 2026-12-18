import type { Metadata } from 'next'
import { DataAnalyticsPage } from '@/components/data-analytics/data-analytics-page'
import { dataAnalyticsIndustryPages } from '@/lib/data-analytics-document-content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/data-analytics/automotive-software-development',
  },
  title: 'Automotive Data Analytics Services in USA | Syntecho',
  description:
    'Custom data analytics for automotive companies. We build production dashboards, sales analytics & supply chain reporting tools tailored to your business.',
  openGraph: {
    images: ogImage('Automotive Data Analytics Services in USA | Syntecho', '/data-analytics/automotive-software-development'),
    title: 'Automotive Data Analytics Services in USA | Syntecho',
    description:
      'Custom data analytics for automotive companies. We build production dashboards, sales analytics & supply chain reporting tools tailored to your business.',
    type: 'website',
    url: 'https://www.syntecho.com/data-analytics/automotive-software-development',
  },
}

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: dataAnalyticsIndustryPages['automotive-software-development'].faq.items.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: faq.answer,
    },
  })),
}

export default function AutomotiveDataAnalyticsPage() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <DataAnalyticsPage config={dataAnalyticsIndustryPages['automotive-software-development']} />
    </main>
  )
}
