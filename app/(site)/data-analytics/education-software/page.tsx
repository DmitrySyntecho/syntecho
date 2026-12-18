import type { Metadata } from 'next'
import { DataAnalyticsPage } from '@/components/data-analytics/data-analytics-page'
import { dataAnalyticsIndustryPages } from '@/lib/data-analytics-document-content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/data-analytics/education-software',
  },
  title: 'Education Data Analytics Services in USA | Syntecho',
  description:
    'Custom data analytics for educational institutions. We develop student performance dashboards, enrollment analytics & learning outcome reporting platforms.',
  openGraph: {
    images: ogImage('Education Data Analytics Services in USA | Syntecho', '/data-analytics/education-software'),
    title: 'Education Data Analytics Services in USA | Syntecho',
    description:
      'Custom data analytics for educational institutions. We develop student performance dashboards, enrollment analytics & learning outcome reporting platforms.',
    type: 'website',
    url: 'https://www.syntecho.com/data-analytics/education-software',
  },
}

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: dataAnalyticsIndustryPages['education-software'].faq.items.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: faq.answer,
    },
  })),
}

export default function EducationDataAnalyticsPage() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <DataAnalyticsPage config={dataAnalyticsIndustryPages['education-software']} />
    </main>
  )
}
