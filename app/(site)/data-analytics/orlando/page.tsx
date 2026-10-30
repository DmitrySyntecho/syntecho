import type { Metadata } from 'next'
import { DataAnalyticsPage } from '@/components/data-analytics/data-analytics-page'
import { dataAnalyticsCityPages } from '@/lib/data-analytics-document-content'

export const metadata: Metadata = {
  alternates: {
    canonical: '/data-analytics/orlando',
  },
  title: 'Data Analytics Services Company in Orlando | Syntecho',
  description:
    "Transform your data into strategic insights with Syntecho's analytics services. Serving businesses across Orlando, we help you make informed decisions.",
  keywords: 'data analytics Orlando, data analytics FL, software development Orlando',
  openGraph: {
    title: 'Data Analytics Company in Orlando | Syntecho',
    description:
      'Syntecho provides data analytics in Orlando, FL. Serving tourism, hospitality, and simulation technology businesses. Get a free consultation.',
    type: 'website',
    url: 'https://syntecho.com/data-analytics/orlando/',
  },
}

export default function DataAnalyticsOrlandoPage() {
  return (
    <main>
      <DataAnalyticsPage config={dataAnalyticsCityPages.orlando} />
    </main>
  )
}
