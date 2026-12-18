import type { Metadata } from 'next'
import { DataAnalyticsPage } from '@/components/data-analytics/data-analytics-page'
import { dataAnalyticsCityPages } from '@/lib/data-analytics-document-content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/data-analytics/nashville',
  },
  title: 'Data Analytics Services Company in Nashville | Syntecho',
  description:
    "Transform your data into strategic insights with Syntecho's analytics services. Serving businesses across Nashville, we help you make informed decisions.",
  keywords:
    'data analytics Nashville, business intelligence Tennessee, data engineering Nashville, software development Nashville',
  openGraph: {
    images: ogImage('Data Analytics Company in Nashville | Syntecho', '/data-analytics/nashville'),
    title: 'Data Analytics Company in Nashville | Syntecho',
    description:
      'Syntecho provides data analytics in Nashville, TN. Serving healthcare IT, music tech, and logistics businesses. Get a free consultation.',
    type: 'website',
    url: 'https://syntecho.com/data-analytics/nashville/',
  },
}

export default function DataAnalyticsNashvillePage() {
  return (
    <main>
      <DataAnalyticsPage config={dataAnalyticsCityPages.nashville} />
    </main>
  )
}
