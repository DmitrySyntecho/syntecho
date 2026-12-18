import type { Metadata } from 'next'
import { PageHero } from '@/components/redesign/kit/page-hero'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/resources/orlando',
  },
  title: 'Software Development Blog in Orlando | Syntecho',
  description: 'Read the latest insights on custom software development, IT consulting, AI, and digital transformation from the experts at Syntecho. Serving Orlando, Florida.',
  keywords: 'software development blog in orlando, software development blog in orlando orlando, software development orlando',
  openGraph: {
    images: ogImage('Software Development Blog in Orlando | Syntecho', '/resources/orlando'),
    title: 'Software Development Blog in Orlando | Syntecho',
    description: 'Read the latest insights on custom software development, IT consulting, AI, and digital transformation from the experts at Syntecho. Serving Orlando, Florida.',
    type: 'website',
    url: 'https://www.syntecho.com/resources/orlando',
  },
}

export default function ResourcesOrlandoPage() {
  return (
    <main>
      <PageHero
        kicker="Resources"
        title={"Software Development Insights & Resources in Orlando"}
        description={"Read the latest insights on custom software development, IT consulting, AI, and digital transformation from the experts at Syntecho. Serving Orlando, Florida."}
        cta={{ label: 'View Resources', href: '/resources' }}
        secondary={{ label: 'Get in Touch', href: '/contact' }}
        scene="blog"
      />
    </main>
  )
}
