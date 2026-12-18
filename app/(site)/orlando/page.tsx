import type { Metadata } from 'next'
import { orlandoCityHubContent } from '@/app/(site)/city-hub-pages-content'
import { CityHubPage } from '@/components/city/city-hub-page'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/orlando',
  },
  title: 'Custom Software Development in Orlando, FL | Syntecho',
  description: 'Syntecho delivers custom software, AI solutions, web & mobile apps, and IT consulting for Orlando and Central Florida businesses. Free consultation.',
  keywords: 'software development company in orlando, software development orlando, custom software central florida',
  openGraph: {
    images: ogImage('Software Development Company in Orlando | Syntecho', '/orlando'),
    title: 'Software Development Company in Orlando | Syntecho',
    description: 'Syntecho is an Orlando-based custom software development company offering web development, AI solutions, IT consulting, and ERP integrations for businesses in Central Florida.',
    type: 'website',
    url: 'https://www.syntecho.com/orlando',
  },
}

export default function OrlandoPage() {
  return (
    <main>
      <CityHubPage content={orlandoCityHubContent} />
    </main>
  )
}
