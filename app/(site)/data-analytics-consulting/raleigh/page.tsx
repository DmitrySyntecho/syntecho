import type { Metadata } from 'next'
import { DataAnalyticsPage } from '@/components/data-analytics/data-analytics-page'
import { dataAnalyticsConsultingCityPages } from '@/lib/data-analytics-consulting-document-content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/data-analytics-consulting/raleigh',
  },
  title: 'Data Analytics Consulting firm in Raleigh | Syntecho',
  description: "Transform your data into strategic insights with Syntecho's analytics consulting in Raleigh, North Carolina. We help you make smarter, faster business...",
  keywords: 'data analytics consulting company in raleigh, data analytics consulting company in raleigh raleigh, software development raleigh',
  openGraph: {
    images: ogImage('Data Analytics Consulting Company in Raleigh | Syntecho', '/data-analytics-consulting/raleigh'),
    title: 'Data Analytics Consulting Company in Raleigh | Syntecho',
    description: 'Syntecho is a Raleigh-based trusted data analytics consulting company offering expert data analytics services and IBM-level professional analytics consulting.',
    type: 'website',
    url: 'https://www.syntecho.com/data-analytics-consulting/raleigh',
  },
}

export default function DataAnalyticsConsultingRaleighPage() {
  return (
    <main>
      <DataAnalyticsPage config={dataAnalyticsConsultingCityPages.raleigh} />
    </main>
  )
}
