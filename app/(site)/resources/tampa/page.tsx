import type { Metadata } from 'next'
import { PageHero } from '@/components/redesign/kit/page-hero'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/resources/tampa',
  },
  title: 'Software Development Blog in Tampa | Syntecho',
  description: 'Read the latest insights on custom software development, IT consulting, AI, and digital transformation from the experts at Syntecho. Serving Tampa, Florida.',
  keywords: 'software development blog in tampa, software development blog in tampa tampa, software development tampa',
  openGraph: {
    images: ogImage('Software Development Blog in Tampa | Syntecho', '/resources/tampa'),
    title: 'Software Development Blog in Tampa | Syntecho',
    description: 'Read the latest insights on custom software development, IT consulting, AI, and digital transformation from the experts at Syntecho. Serving Tampa, Florida.',
    type: 'website',
    url: 'https://www.syntecho.com/resources/tampa',
  },
}

export default function ResourcesTampaPage() {
  return (
    <main>
      <PageHero
        kicker="Resources"
        title={"Software Development Insights & Resources in Tampa"}
        description={"Read the latest insights on custom software development, IT consulting, AI, and digital transformation from the experts at Syntecho. Serving Tampa, Florida."}
        cta={{ label: 'View Resources', href: '/resources' }}
        secondary={{ label: 'Get in Touch', href: '/contact' }}
        scene="blog"
      />
    </main>
  )
}
