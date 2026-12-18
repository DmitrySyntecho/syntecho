import type { Metadata } from 'next'
import { PageHero } from '@/components/redesign/kit/page-hero'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/resources/raleigh',
  },
  title: 'Software Development Blog in Raleigh | Syntecho',
  description: 'Read the latest insights on custom software development, IT consulting, AI, and digital transformation from the experts at Synt Serving Raleigh, North Carolina.',
  keywords: 'software development blog in raleigh, software development blog in raleigh raleigh, software development raleigh',
  openGraph: {
    images: ogImage('Software Development Blog in Raleigh | Syntecho', '/resources/raleigh'),
    title: 'Software Development Blog in Raleigh | Syntecho',
    description: 'Read the latest insights on custom software development, IT consulting, AI, and digital transformation from the experts at Synt Serving Raleigh, North Carolina.',
    type: 'website',
    url: 'https://www.syntecho.com/resources/raleigh',
  },
}

export default function ResourcesRaleighPage() {
  return (
    <main>
      <PageHero
        kicker="Resources"
        title={"Software Development Insights & Resources in Raleigh"}
        description={"Read the latest insights on custom software development, IT consulting, AI, and digital transformation from the experts at Synt Serving Raleigh, North Carolina."}
        cta={{ label: 'View Resources', href: '/resources' }}
        secondary={{ label: 'Get in Touch', href: '/contact' }}
        scene="blog"
      />
    </main>
  )
}
