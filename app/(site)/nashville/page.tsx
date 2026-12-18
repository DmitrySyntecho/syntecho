import type { Metadata } from 'next'
import { nashvilleCityHubContent } from '@/app/(site)/city-hub-pages-content'
import { CityHubPage } from '@/components/city/city-hub-page'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/nashville',
  },
  title: 'Custom Software Development in Nashville, TN | Syntecho',
  description: 'Syntecho delivers custom software, AI solutions, web & mobile apps, and IT consulting for Nashville and Middle Tennessee businesses. Free consultation.',
  keywords: 'software development company in nashville, software development nashville, custom software tennessee',
  openGraph: {
    images: ogImage('Software Development Company in Nashville | Syntecho', '/nashville'),
    title: 'Software Development Company in Nashville | Syntecho',
    description: 'Syntecho is a Nashville-based custom software development company offering web development, AI solutions, IT consulting, and ERP integrations for businesses in Middle Tennessee.',
    type: 'website',
    url: 'https://www.syntecho.com/nashville',
  },
}

export default function NashvillePage() {
  return (
    <main>
      <CityHubPage content={nashvilleCityHubContent} />
    </main>
  )
}
