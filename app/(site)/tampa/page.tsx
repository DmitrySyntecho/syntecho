import type { Metadata } from 'next'
import { CityHubPage } from '@/components/city/city-hub-page'

export const metadata: Metadata = {
  alternates: {
    canonical: '/tampa',
  },
  title: 'Custom Software Development Company in Tampa, FL | Syntecho',
  description: 'Syntecho delivers custom software, AI solutions, web & mobile apps, and IT consulting for Tampa and Tampa Bay Area businesses. Free consultation.',
  keywords: 'software development company in tampa, software development tampa, custom software tampa bay florida',
  openGraph: {
    title: 'Software Development Company in Tampa | Syntecho',
    description: 'Syntecho is a Tampa-based custom software development company offering web development, AI solutions, IT consulting, and ERP integrations for businesses in the Tampa Bay Area.',
    type: 'website',
    url: 'https://www.syntecho.com/tampa',
  },
}

export default function TampaPage() {
  return (
    <main>
      <CityHubPage
        city="Tampa"
        state="Florida"
        region="the Tampa Bay Area"
        slug="tampa"
        h1="Software Development Company in Tampa, FL"
        description="Tampa is a rapidly growing business center in Florida, with a strong presence in finance, healthcare, logistics, and technology sectors. Syntecho delivers custom software, AI solutions, and IT consulting to businesses throughout Tampa, St. Petersburg, and the Tampa Bay Area."
      />
    </main>
  )
}
