import type { Metadata } from 'next'
import { PageHero } from '@/components/redesign/kit/page-hero'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/careers/raleigh',
  },
  title: 'Join Our Tech Team in Raleigh | Syntecho',
  description: 'Explore career opportunities at Syntecho. We are hiring talented software developers, engineers, and IT consultants. Serving Raleigh, North Carolina.',
  keywords: 'join our tech team in raleigh, join our tech team in raleigh raleigh, software development raleigh',
  openGraph: {
    images: ogImage('Join Our Tech Team in Raleigh | Syntecho', '/careers/raleigh'),
    title: 'Join Our Tech Team in Raleigh | Syntecho',
    description: 'Explore career opportunities at Syntecho. We are hiring talented software developers, engineers, and IT consultants. Serving Raleigh, North Carolina.',
    type: 'website',
    url: 'https://www.syntecho.com/careers/raleigh',
  },
}

export default function CareersRaleighPage() {
  return (
    <main>
      <PageHero
        title="Join the Syntecho Engineering Team in Raleigh"
        description="Explore career opportunities at Syntecho. We are hiring talented software developers, engineers, and IT consultants. Serving Raleigh, North Carolina."
        cta={{ label: 'View Careers', href: '/careers' }}
        secondary={{ label: 'Get in Touch', href: '/contact' }}
        scene="careers"
      />
    </main>
  )
}
