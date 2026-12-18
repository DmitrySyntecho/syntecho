import type { Metadata } from 'next'
import { PageHero } from '@/components/redesign/kit/page-hero'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/about/orlando',
  },
  title: 'Software Development Company in Orlando | Syntecho',
  description: 'Learn about Syntecho, a leading software development company dedicated to building custom software, automating operations, and integra Serving Orlando, Florida.',
  keywords: 'software development company in orlando, software development company in orlando orlando, software development orlando',
  openGraph: {
    images: ogImage('Software Development Company in Orlando | Syntecho', '/about/orlando'),
    title: 'Software Development Company in Orlando | Syntecho',
    description: 'Learn about Syntecho, a leading software development company dedicated to building custom software, automating operations, and integra Serving Orlando, Florida.',
    type: 'website',
    url: 'https://www.syntecho.com/about/orlando',
  },
}

export default function AboutOrlandoPage() {
  return (
    <main>
      <PageHero
        title="About Syntecho: Engineering Business Growth in Orlando"
        description="Learn about Syntecho, a leading software development company dedicated to building custom software, automating operations, and integra Serving Orlando, Florida."
        cta={{ label: "View About", href: '/about' }}
        secondary={{ label: "Get in Touch", href: '/contact' }}
        scene="about"
      />
    </main>
  )
}
