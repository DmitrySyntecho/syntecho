import type { Metadata } from 'next'
import { DataAnalyticsPage } from '@/components/data-analytics/data-analytics-page'
import { dataAnalyticsConsultingCityPages } from '@/lib/data-analytics-consulting-document-content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/data-analytics-consulting/west-palm-beach',
  },
  title: 'Data Analytics Consulting firm in West Palm Beach | Syntecho',
  description: "Transform your data into strategic insights with Syntecho's analytics consulting in West Palm Beach, Florida. We help you make smarter, faster business...",
  keywords: 'data analytics consulting company in west palm beach, data analytics consulting company in west palm beach west palm beach, software development west palm beach',
  openGraph: {
    images: ogImage('Data Analytics Consulting Company in West Palm Beach | Syntecho', '/data-analytics-consulting/west-palm-beach'),
    title: 'Data Analytics Consulting Company in West Palm Beach | Syntecho',
    description: 'Syntecho is a trusted data analytics consulting company offering expert data analytics services and IBM-level professional ana Serving West Palm Beach, Florida.',
    type: 'website',
    url: 'https://www.syntecho.com/data-analytics-consulting/west-palm-beach',
  },
}

export default function DataAnalyticsConsultingWestPalmBeachPage() {
  return (
    <main>
      <DataAnalyticsPage config={dataAnalyticsConsultingCityPages['west-palm-beach']} />
    </main>
  )
}
