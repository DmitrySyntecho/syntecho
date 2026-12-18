import type { Metadata } from 'next'
import { PageHero } from '@/components/redesign/kit/page-hero'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/careers/tampa',
  },
  title: 'Careers at Syntecho | Join Our Tech Team in Tampa | Syntecho',
  description: 'Explore career opportunities at Syntecho. We are hiring talented software developers, engineers, and IT consultants. Serving Tampa, Florida.',
  keywords: 'careers at   join our tech team in tampa, careers at   join our tech team in tampa tampa, software development tampa',
  openGraph: {
    images: ogImage('Careers at Syntecho | Join Our Tech Team in Tampa | Syntecho', '/careers/tampa'),
    title: 'Careers at Syntecho | Join Our Tech Team in Tampa | Syntecho',
    description: 'Explore career opportunities at Syntecho. We are hiring talented software developers, engineers, and IT consultants. Serving Tampa, Florida.',
    type: 'website',
    url: 'https://www.syntecho.com/careers/tampa',
  },
}

export default function CareersTampaPage() {
  return (
    <main>
      <PageHero
        title="Join the Syntecho Engineering Team in Tampa"
        description="Explore career opportunities at Syntecho. We are hiring talented software developers, engineers, and IT consultants. Serving Tampa, Florida."
        cta={{ label: 'View Careers', href: '/careers' }}
        secondary={{ label: 'Get in Touch', href: '/contact' }}
        scene="careers"
      />
    </main>
  )
}
