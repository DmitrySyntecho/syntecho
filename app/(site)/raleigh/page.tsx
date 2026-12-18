import type { Metadata } from 'next'
import { raleighCityHubContent } from '@/app/(site)/city-hub-pages-content'
import { CityHubPage } from '@/components/city/city-hub-page'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/raleigh',
  },
  title: 'Custom Software Development in Raleigh, NC | Syntecho',
  description: 'Syntecho delivers custom software, AI solutions, web & mobile apps, and IT consulting for Raleigh and Research Triangle businesses. Free consultation.',
  keywords: 'software development company in raleigh, software development raleigh, custom software research triangle nc',
  openGraph: {
    images: ogImage('Software Development Company in Raleigh | Syntecho', '/raleigh'),
    title: 'Software Development Company in Raleigh | Syntecho',
    description: 'Syntecho is a Raleigh-based custom software development company offering web development, AI solutions, IT consulting, and ERP integrations for businesses in the Research Triangle.',
    type: 'website',
    url: 'https://www.syntecho.com/raleigh',
  },
}

export default function RaleighPage() {
  return (
    <main>
      <CityHubPage content={raleighCityHubContent} />
    </main>
  )
}
