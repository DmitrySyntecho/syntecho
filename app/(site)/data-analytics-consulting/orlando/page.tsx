import type { Metadata } from 'next'
import { DataAnalyticsPage } from '@/components/data-analytics/data-analytics-page'
import { dataAnalyticsConsultingCityPages } from '@/lib/data-analytics-consulting-document-content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/data-analytics-consulting/orlando',
  },
  title: 'Data Analytics Consulting firm in Orlando | Syntecho',
  description: "Transform your data into strategic insights with Syntecho's analytics consulting in Orlando, Florida. We help you make smarter, faster business decisions.",
  keywords: 'data analytics consulting company in orlando, data analytics consulting company in orlando orlando, software development orlando',
  openGraph: {
    images: ogImage('Data Analytics Consulting Company in Orlando | Syntecho', '/data-analytics-consulting/orlando'),
    title: 'Data Analytics Consulting Company in Orlando | Syntecho',
    description: 'Syntecho is a Orlando-based trusted data analytics consulting company offering expert data analytics services and IBM-level professional analytics consulting.',
    type: 'website',
    url: 'https://www.syntecho.com/data-analytics-consulting/orlando',
  },
}

export default function DataAnalyticsConsultingOrlandoPage() {
  return (
    <main>
      <DataAnalyticsPage config={dataAnalyticsConsultingCityPages.orlando} />
    </main>
  )
}
