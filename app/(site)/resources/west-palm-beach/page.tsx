import type { Metadata } from 'next'
import { PageHero } from '@/components/redesign/kit/page-hero'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/resources/west-palm-beach',
  },
  title: 'Software Development Blog in West Palm Beach | Syntecho',
  description: 'Read the latest insights on custom software development, IT consulting, AI, and digital transformation from the experts at Syn Serving West Palm Beach, Florida.',
  keywords: 'software development blog in west palm beach, software development blog in west palm beach west palm beach, software development west palm beach',
  openGraph: {
    images: ogImage('Software Development Blog in West Palm Beach | Syntecho', '/resources/west-palm-beach'),
    title: 'Software Development Blog in West Palm Beach | Syntecho',
    description: 'Read the latest insights on custom software development, IT consulting, AI, and digital transformation from the experts at Syn Serving West Palm Beach, Florida.',
    type: 'website',
    url: 'https://www.syntecho.com/resources/west-palm-beach',
  },
}

export default function ResourcesWestPalmBeachPage() {
  return (
    <main>
      <PageHero
        kicker="Resources"
        title={"Software Development Insights & Resources in West Palm Beach"}
        description={"Read the latest insights on custom software development, IT consulting, AI, and digital transformation from the experts at Syn Serving West Palm Beach, Florida."}
        cta={{ label: 'View Resources', href: '/resources' }}
        secondary={{ label: 'Get in Touch', href: '/contact' }}
        scene="blog"
      />
    </main>
  )
}
