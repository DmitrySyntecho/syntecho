import type { Metadata } from 'next'
import { westPalmBeachCityHubContent } from '@/app/(site)/city-hub-pages-content'
import { CityHubPage } from '@/components/city/city-hub-page'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/west-palm-beach',
  },
  title: 'Software Development in West Palm Beach, FL | Syntecho',
  description: 'Syntecho delivers custom software, AI solutions, web & mobile apps, and IT consulting for West Palm Beach and South Florida businesses. Free consultation.',
  keywords: 'software development company in west palm beach, software development west palm beach, custom software south florida',
  openGraph: {
    images: ogImage('Software Development Company in West Palm Beach | Syntecho', '/west-palm-beach'),
    title: 'Software Development Company in West Palm Beach | Syntecho',
    description: 'Syntecho is a West Palm Beach-based custom software development company offering web development, AI solutions, IT consulting, and ERP integrations for businesses in South Florida.',
    type: 'website',
    url: 'https://www.syntecho.com/west-palm-beach',
  },
}

export default function WestPalmBeachPage() {
  return (
    <main>
      <CityHubPage content={westPalmBeachCityHubContent} />
    </main>
  )
}
