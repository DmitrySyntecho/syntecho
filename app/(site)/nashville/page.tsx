import type { Metadata } from 'next'
import { CityHubPage } from '@/components/city/city-hub-page'

export const metadata: Metadata = {
  alternates: {
    canonical: '/nashville',
  },
  title: 'Custom Software Development in Nashville, TN | Syntecho',
  description: 'Syntecho delivers custom software, AI solutions, web & mobile apps, and IT consulting for Nashville and Middle Tennessee businesses. Free consultation.',
  keywords: 'software development company in nashville, software development nashville, custom software tennessee',
  openGraph: {
    title: 'Software Development Company in Nashville | Syntecho',
    description: 'Syntecho is a Nashville-based custom software development company offering web development, AI solutions, IT consulting, and ERP integrations for businesses in Middle Tennessee.',
    type: 'website',
    url: 'https://www.syntecho.com/nashville',
  },
}

export default function NashvillePage() {
  return (
    <main>
      <CityHubPage
        city="Nashville"
        state="Tennessee"
        region="Middle Tennessee"
        slug="nashville"
        h1="Software Development Company in Nashville, TN"
        description="Nashville is one of the South's fastest-growing cities, with a booming healthcare IT sector, logistics industry, and a thriving entrepreneurial ecosystem. Syntecho delivers custom software, AI solutions, and IT consulting to businesses throughout Nashville, Brentwood, and Middle Tennessee."
      />
    </main>
  )
}
