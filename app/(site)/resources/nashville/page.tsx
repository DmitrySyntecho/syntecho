import type { Metadata } from 'next'
import { PageHero } from '@/components/redesign/kit/page-hero'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/resources/nashville',
  },
  title: 'Software Development Blog in Nashville | Syntecho',
  description: 'Read the latest insights on custom software development, IT consulting, AI, and digital transformation from the experts at Syntech Serving Nashville, Tennessee.',
  keywords: 'software development blog in nashville, software development blog in nashville nashville, software development nashville',
  openGraph: {
    images: ogImage('Software Development Blog in Nashville | Syntecho', '/resources/nashville'),
    title: 'Software Development Blog in Nashville | Syntecho',
    description: 'Read the latest insights on custom software development, IT consulting, AI, and digital transformation from the experts at Syntech Serving Nashville, Tennessee.',
    type: 'website',
    url: 'https://www.syntecho.com/resources/nashville',
  },
}

export default function ResourcesNashvillePage() {
  return (
    <main>
      <PageHero
        kicker="Resources"
        title={"Software Development Insights & Resources in Nashville"}
        description={"Read the latest insights on custom software development, IT consulting, AI, and digital transformation from the experts at Syntech Serving Nashville, Tennessee."}
        cta={{ label: 'View Resources', href: '/resources' }}
        secondary={{ label: 'Get in Touch', href: '/contact' }}
        scene="blog"
      />
    </main>
  )
}
