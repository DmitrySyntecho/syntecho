import type { Metadata } from 'next'
import { DataAnalyticsPage } from '@/components/data-analytics/data-analytics-page'
import { dataAnalyticsIndustryPages } from '@/lib/data-analytics-document-content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/data-analytics/healthcare-software',
  },
  title: 'Healthcare Data Analytics Services in USA | Syntecho',
  description:
    'Custom data analytics for healthcare organizations. We develop BI dashboards, clinical reporting & predictive analytics platforms for medical data.',
  openGraph: {
    images: ogImage('Healthcare Data Analytics Services in USA | Syntecho', '/data-analytics/healthcare-software'),
    title: 'Healthcare Data Analytics Services in USA | Syntecho',
    description:
      'Custom data analytics for healthcare organizations. We develop BI dashboards, clinical reporting & predictive analytics platforms for medical data.',
    type: 'website',
    url: 'https://www.syntecho.com/data-analytics/healthcare-software',
  },
}

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: dataAnalyticsIndustryPages['healthcare-software'].faq.items.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: faq.answer,
    },
  })),
}

export default function HealthcareDataAnalyticsPage() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <DataAnalyticsPage config={dataAnalyticsIndustryPages['healthcare-software']} />
    </main>
  )
}
