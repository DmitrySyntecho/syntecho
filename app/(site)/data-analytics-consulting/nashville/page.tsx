import type { Metadata } from 'next'
import { DataAnalyticsPage } from '@/components/data-analytics/data-analytics-page'
import { dataAnalyticsConsultingCityPages } from '@/lib/data-analytics-consulting-document-content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/data-analytics-consulting/nashville',
  },
  title: 'Data Analytics Consulting firm in Nashville | Syntecho',
  description: "Transform your data into strategic insights with Syntecho's analytics consulting in Nashville, Tennessee. We help you make smarter, faster business decisions.",
  keywords: 'data analytics consulting company in nashville, data analytics consulting company in nashville nashville, software development nashville',
  openGraph: {
    images: ogImage('Data Analytics Consulting Company in Nashville | Syntecho', '/data-analytics-consulting/nashville'),
    title: 'Data Analytics Consulting Company in Nashville | Syntecho',
    description: 'Syntecho is a Nashville-based trusted data analytics consulting company offering expert data analytics services and IBM-level professional analytics consulting.',
    type: 'website',
    url: 'https://www.syntecho.com/data-analytics-consulting/nashville',
  },
}

export default function DataAnalyticsConsultingNashvillePage() {
  return (
    <main>
      <DataAnalyticsPage config={dataAnalyticsConsultingCityPages.nashville} />
    </main>
  )
}
