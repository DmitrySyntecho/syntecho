import type { Metadata } from 'next'
import { DataAnalyticsPage } from '@/components/data-analytics/data-analytics-page'
import { dataAnalyticsCityPages } from '@/lib/data-analytics-document-content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/data-analytics/west-palm-beach',
  },
  title: 'Data Analytics Services Company in West Palm Beach | Syntecho',
  description:
    "Transform your data into strategic insights with Syntecho's analytics services. Serving businesses across West Palm Beach, we help you make informed decisions.",
  keywords:
    'data analytics West Palm Beach, data analytics South Florida, data analytics Boca Raton, data analytics Fort Lauderdale',
  openGraph: {
    images: ogImage('Data Analytics Company in West Palm Beach | Syntecho', '/data-analytics/west-palm-beach'),
    title: 'Data Analytics Company in West Palm Beach | Syntecho',
    description:
      'Syntecho provides data analytics in West Palm Beach, FL. Serving healthcare, finance, and real estate businesses. Get a free consultation.',
    type: 'website',
    url: 'https://syntecho.com/data-analytics/west-palm-beach/',
  },
}

export default function DataAnalyticsWestPalmBeachPage() {
  return (
    <main>
      <DataAnalyticsPage config={dataAnalyticsCityPages['west-palm-beach']} />
    </main>
  )
}
