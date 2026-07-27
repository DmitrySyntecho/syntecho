import type { Metadata } from 'next'
import { CityHubPage } from '@/components/city/city-hub-page'

export const metadata: Metadata = {
  alternates: {
    canonical: '/west-palm-beach',
  },
  title: 'Software Development in West Palm Beach, FL | Syntecho',
  description: 'Syntecho delivers custom software, AI solutions, web & mobile apps, and IT consulting for West Palm Beach and South Florida businesses. Free consultation.',
  keywords: 'software development company in west palm beach, software development west palm beach, custom software south florida',
  openGraph: {
    title: 'Software Development Company in West Palm Beach | Syntecho',
    description: 'Syntecho is a West Palm Beach-based custom software development company offering web development, AI solutions, IT consulting, and ERP integrations for businesses in South Florida.',
    type: 'website',
    url: 'https://www.syntecho.com/west-palm-beach',
  },
}

export default function WestPalmBeachPage() {
  return (
    <main>
      <CityHubPage
        city="West Palm Beach"
        state="Florida"
        region="South Florida"
        slug="west-palm-beach"
        h1="Software Development Company in West Palm Beach, FL"
        description="West Palm Beach is a thriving business hub in South Florida, home to a growing technology sector across finance, healthcare, and real estate. Syntecho delivers custom software, AI solutions, and IT consulting to businesses throughout West Palm Beach, Boca Raton, and South Florida."
      />
    </main>
  )
}
