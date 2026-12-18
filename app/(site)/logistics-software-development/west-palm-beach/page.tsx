import type { Metadata } from 'next'
import { LogisticsSoftwareDevelopmentPage } from '@/components/logistics-software-development/logistics-software-development-page'
import { logisticsSoftwareDevelopmentCityPages } from '@/lib/logistics-software-development-document-content'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/logistics-software-development/west-palm-beach',
  },
  title: 'Logistics Software Development Company in West Palm Beach | Syntecho',
  description: 'Transform your logistics operations with Syntecho, a premier software development company in West Palm Beach, specializing in tailored solutions for your...',
  keywords: 'logistics software development comp in west palm beach, logistics software development comp in west palm beach west palm beach, software development west palm beach',
  openGraph: {
    images: ogImage('Logistics Software Development Comp in West Palm Beach | Syntecho', '/logistics-software-development/west-palm-beach'),
    title: 'Logistics Software Development Comp in West Palm Beach | Syntecho',
    description: 'Syntecho is a leading logistics software development company offering custom fleet management, route optimization, and Serving West Palm Beach, Florida.',
    type: 'website',
    url: 'https://www.syntecho.com/logistics-software-development/west-palm-beach',
  },
}

export default function LogisticsSoftwareDevelopmentWestPalmBeachPage() {
  return (
    <main>
      <LogisticsSoftwareDevelopmentPage
        config={logisticsSoftwareDevelopmentCityPages['west-palm-beach']}
      />
    </main>
  )
}
