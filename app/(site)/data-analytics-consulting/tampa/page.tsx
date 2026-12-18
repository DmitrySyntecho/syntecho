import type { Metadata } from 'next'
import { DataAnalyticsPage } from '@/components/data-analytics/data-analytics-page'
import { dataAnalyticsConsultingCityPages } from '@/lib/data-analytics-consulting-document-content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/data-analytics-consulting/tampa',
  },
  title: 'Data Analytics Consulting firm in Tampa | Syntecho',
  description: "Transform your data into strategic insights with Syntecho's analytics consulting in Tampa, Florida. We help you make smarter, faster business decisions.",
  keywords: 'data analytics consulting company in tampa, data analytics consulting company in tampa tampa, software development tampa',
  openGraph: {
    images: ogImage('Data Analytics Consulting Company in Tampa | Syntecho', '/data-analytics-consulting/tampa'),
    title: 'Data Analytics Consulting Company in Tampa | Syntecho',
    description: 'Syntecho is a Tampa-based trusted data analytics consulting company offering expert data analytics services and IBM-level professional analytics consulting.',
    type: 'website',
    url: 'https://www.syntecho.com/data-analytics-consulting/tampa',
  },
}

export default function DataAnalyticsConsultingTampaPage() {
  return (
    <main>
      <DataAnalyticsPage config={dataAnalyticsConsultingCityPages.tampa} />
    </main>
  )
}
