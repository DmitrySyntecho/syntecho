import type { Metadata } from 'next'
import { DataAnalyticsPage } from '@/components/data-analytics/data-analytics-page'
import { dataAnalyticsCityPages } from '@/lib/data-analytics-document-content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/data-analytics/tampa',
  },
  title: 'Data Analytics Services Company in Tampa | Syntecho',
  description:
    "Transform your data into strategic insights with Syntecho's analytics services. Serving businesses across Tampa, we help you make informed decisions.",
  keywords: 'data analytics Tampa, data analytics FL, software development Tampa',
  openGraph: {
    images: ogImage('Data Analytics Company in Tampa | Syntecho', '/data-analytics/tampa'),
    title: 'Data Analytics Company in Tampa | Syntecho',
    description:
      'Syntecho provides data analytics in Tampa, FL. Serving finance, cybersecurity, and logistics businesses. Get a free consultation.',
    type: 'website',
    url: 'https://syntecho.com/data-analytics/tampa/',
  },
}

export default function DataAnalyticsTampaPage() {
  return (
    <main>
      <DataAnalyticsPage config={dataAnalyticsCityPages.tampa} />
    </main>
  )
}
