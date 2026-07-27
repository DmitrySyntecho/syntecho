import type { Metadata } from 'next'
import { CityHubPage } from '@/components/city/city-hub-page'

export const metadata: Metadata = {
  alternates: {
    canonical: '/orlando',
  },
  title: 'Custom Software Development in Orlando, FL | Syntecho',
  description: 'Syntecho delivers custom software, AI solutions, web & mobile apps, and IT consulting for Orlando and Central Florida businesses. Free consultation.',
  keywords: 'software development company in orlando, software development orlando, custom software central florida',
  openGraph: {
    title: 'Software Development Company in Orlando | Syntecho',
    description: 'Syntecho is an Orlando-based custom software development company offering web development, AI solutions, IT consulting, and ERP integrations for businesses in Central Florida.',
    type: 'website',
    url: 'https://www.syntecho.com/orlando',
  },
}

export default function OrlandoPage() {
  return (
    <main>
      <CityHubPage
        city="Orlando"
        state="Florida"
        region="Central Florida"
        slug="orlando"
        h1="Software Development Company in Orlando, FL"
        description="Orlando is one of Florida's fastest-growing tech and business hubs, with thriving industries across tourism, hospitality, healthcare, and logistics. Syntecho delivers custom software, AI solutions, and IT consulting to businesses throughout Orlando, Kissimmee, and Central Florida."
      />
    </main>
  )
}
