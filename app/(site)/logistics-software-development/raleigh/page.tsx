import type { Metadata } from 'next'
import { LogisticsSoftwareDevelopmentPage } from '@/components/logistics-software-development/logistics-software-development-page'
import { logisticsSoftwareDevelopmentCityPages } from '@/lib/logistics-software-development-document-content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/logistics-software-development/raleigh',
  },
  title: 'Logistics Software Development Company in Raleigh | Syntecho',
  description: 'Transform your logistics operations with Syntecho, a premier software development company in Raleigh, specializing in tailored solutions for your business...',
  keywords: 'logistics software development company in raleigh, logistics software development company in raleigh raleigh, software development raleigh',
  openGraph: {
    images: ogImage('Logistics Software Development Company in Raleigh | Syntecho', '/logistics-software-development/raleigh'),
    title: 'Logistics Software Development Company in Raleigh | Syntecho',
    description: 'Syntecho is a leading logistics software development company offering custom fleet management, route optimization, and supply c Serving Raleigh, North Carolina.',
    type: 'website',
    url: 'https://www.syntecho.com/logistics-software-development/raleigh',
  },
}

export default function LogisticsSoftwareDevelopmentRaleighPage() {
  return (
    <main>
      <LogisticsSoftwareDevelopmentPage config={logisticsSoftwareDevelopmentCityPages.raleigh} />
    </main>
  )
}
