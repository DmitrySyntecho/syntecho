import type { Metadata } from 'next'
import { PageHero } from '@/components/redesign/kit/page-hero'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/about/tampa',
  },
  title: 'Software Development Company in Tampa | Syntecho',
  description: 'Learn about Syntecho, a leading software development company dedicated to building custom software, automating operations, and integrati Serving Tampa, Florida.',
  keywords: 'software development company in tampa, software development company in tampa tampa, software development tampa',
  openGraph: {
    images: ogImage('Software Development Company in Tampa | Syntecho', '/about/tampa'),
    title: 'Software Development Company in Tampa | Syntecho',
    description: 'Learn about Syntecho, a leading software development company dedicated to building custom software, automating operations, and integrati Serving Tampa, Florida.',
    type: 'website',
    url: 'https://www.syntecho.com/about/tampa',
  },
}

export default function AboutTampaPage() {
  return (
    <main>
      <PageHero
        title="About Syntecho: Engineering Business Growth in Tampa"
        description="Learn about Syntecho, a leading software development company dedicated to building custom software, automating operations, and integrati Serving Tampa, Florida."
        cta={{ label: "View About", href: '/about' }}
        secondary={{ label: "Get in Touch", href: '/contact' }}
        scene="about"
      />
    </main>
  )
}
