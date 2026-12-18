import type { Metadata } from 'next'
import { PageHero } from '@/components/redesign/kit/page-hero'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/careers/orlando',
  },
  title: 'Join Our Tech Team in Orlando | Syntecho',
  description: 'Explore career opportunities at Syntecho. We are hiring talented software developers, engineers, and IT consultants. Serving Orlando, Florida.',
  keywords: 'join our tech team in orlando, join our tech team in orlando orlando, software development orlando',
  openGraph: {
    images: ogImage('Join Our Tech Team in Orlando | Syntecho', '/careers/orlando'),
    title: 'Join Our Tech Team in Orlando | Syntecho',
    description: 'Explore career opportunities at Syntecho. We are hiring talented software developers, engineers, and IT consultants. Serving Orlando, Florida.',
    type: 'website',
    url: 'https://www.syntecho.com/careers/orlando',
  },
}

export default function CareersOrlandoPage() {
  return (
    <main>
      <PageHero
        title="Join the Syntecho Engineering Team in Orlando"
        description="Explore career opportunities at Syntecho. We are hiring talented software developers, engineers, and IT consultants. Serving Orlando, Florida."
        cta={{ label: 'View Careers', href: '/careers' }}
        secondary={{ label: 'Get in Touch', href: '/contact' }}
        scene="careers"
      />
    </main>
  )
}
