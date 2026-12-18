import type { Metadata } from 'next'
import { DataAnalyticsPage } from '@/components/data-analytics/data-analytics-page'
import { dataAnalyticsCityPages } from '@/lib/data-analytics-document-content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/data-analytics/raleigh',
  },
  title: 'Data Analytics Services Company in Raleigh | Syntecho',
  description:
    "Transform your data into strategic insights with Syntecho's analytics services. Serving businesses across Raleigh, we help you make informed decisions.",
  keywords:
    'data analytics Raleigh, business intelligence North Carolina, data engineering Raleigh, software development Raleigh',
  openGraph: {
    images: ogImage('Data Analytics Company in Raleigh | Syntecho', '/data-analytics/raleigh'),
    title: 'Data Analytics Company in Raleigh | Syntecho',
    description:
      'Syntecho provides data analytics in Raleigh, NC. Serving biotech, research, and enterprise technology businesses. Get a free consultation.',
    type: 'website',
    url: 'https://syntecho.com/data-analytics/raleigh/',
  },
}

export default function DataAnalyticsRaleighPage() {
  return (
    <main>
      <DataAnalyticsPage config={dataAnalyticsCityPages.raleigh} />
    </main>
  )
}
