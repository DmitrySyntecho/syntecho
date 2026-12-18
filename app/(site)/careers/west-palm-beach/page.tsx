import type { Metadata } from 'next'
import { PageHero } from '@/components/redesign/kit/page-hero'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/careers/west-palm-beach',
  },
  title: 'Join Our Tech Team in West Palm Beach | Syntecho',
  description: 'Explore career opportunities at Syntecho. We are hiring talented software developers, engineers, and IT consultants. Serving West Palm Beach, Florida.',
  keywords: 'join our tech team in west palm beach, join our tech team in west palm beach west palm beach, software development west palm beach',
  openGraph: {
    images: ogImage('Join Our Tech Team in West Palm Beach | Syntecho', '/careers/west-palm-beach'),
    title: 'Join Our Tech Team in West Palm Beach | Syntecho',
    description: 'Explore career opportunities at Syntecho. We are hiring talented software developers, engineers, and IT consultants. Serving West Palm Beach, Florida.',
    type: 'website',
    url: 'https://www.syntecho.com/careers/west-palm-beach',
  },
}

export default function CareersWestPalmBeachPage() {
  return (
    <main>
      <PageHero
        title="Join the Syntecho Engineering Team in West Palm Beach"
        description="Explore career opportunities at Syntecho. We are hiring talented software developers, engineers, and IT consultants. Serving West Palm Beach, Florida."
        cta={{ label: 'View Careers', href: '/careers' }}
        secondary={{ label: 'Get in Touch', href: '/contact' }}
        scene="careers"
      />
    </main>
  )
}
