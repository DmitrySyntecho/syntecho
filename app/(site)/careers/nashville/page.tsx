import type { Metadata } from 'next'
import { PageHero } from '@/components/redesign/kit/page-hero'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/careers/nashville',
  },
  title: 'Join Our Tech Team in Nashville | Syntecho',
  description: 'Explore career opportunities at Syntecho. We are hiring talented software developers, engineers, and IT consultants. Serving Nashville, Tennessee.',
  keywords: 'join our tech team in nashville, join our tech team in nashville nashville, software development nashville',
  openGraph: {
    images: ogImage('Join Our Tech Team in Nashville | Syntecho', '/careers/nashville'),
    title: 'Join Our Tech Team in Nashville | Syntecho',
    description: 'Explore career opportunities at Syntecho. We are hiring talented software developers, engineers, and IT consultants. Serving Nashville, Tennessee.',
    type: 'website',
    url: 'https://www.syntecho.com/careers/nashville',
  },
}

export default function CareersNashvillePage() {
  return (
    <main>
      <PageHero
        title="Join the Syntecho Engineering Team in Nashville"
        description="Explore career opportunities at Syntecho. We are hiring talented software developers, engineers, and IT consultants. Serving Nashville, Tennessee."
        cta={{ label: 'View Careers', href: '/careers' }}
        secondary={{ label: 'Get in Touch', href: '/contact' }}
        scene="careers"
      />
    </main>
  )
}
