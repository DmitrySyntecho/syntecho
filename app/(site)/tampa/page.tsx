import type { Metadata } from 'next'
import { tampaCityHubContent } from '@/app/(site)/city-hub-pages-content'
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
      <CityHubPage content={tampaCityHubContent} />
    </main>
  )
}
