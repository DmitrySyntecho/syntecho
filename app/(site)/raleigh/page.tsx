import type { Metadata } from 'next'
import { CityHubPage } from '@/components/city/city-hub-page'

export const metadata: Metadata = {
  alternates: {
    canonical: '/raleigh',
  },
  title: 'Custom Software Development in Raleigh, NC | Syntecho',
  description: 'Syntecho delivers custom software, AI solutions, web & mobile apps, and IT consulting for Raleigh and Research Triangle businesses. Free consultation.',
  keywords: 'software development company in raleigh, software development raleigh, custom software research triangle nc',
  openGraph: {
    title: 'Software Development Company in Raleigh | Syntecho',
    description: 'Syntecho is a Raleigh-based custom software development company offering web development, AI solutions, IT consulting, and ERP integrations for businesses in the Research Triangle.',
    type: 'website',
    url: 'https://www.syntecho.com/raleigh',
  },
}

export default function RaleighPage() {
  return (
    <main>
      <CityHubPage
        city="Raleigh"
        state="North Carolina"
        region="the Research Triangle"
        slug="raleigh"
        h1="Software Development Company in Raleigh, NC"
        description="Raleigh is at the heart of the Research Triangle — one of the nation's most innovative technology and life sciences corridors, with leading companies in biotech, finance, and enterprise software. Syntecho delivers custom software, AI solutions, and IT consulting to businesses throughout Raleigh, Durham, and the Research Triangle."
      />
    </main>
  )
}
