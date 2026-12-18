import type { Metadata } from 'next'
import { PageHero } from '@/components/redesign/kit/page-hero'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/about/raleigh',
  },
  title: 'Software Development Company in Raleigh | Syntecho',
  description: 'Learn about Syntecho, a leading software development company dedicated to building custom software, automating operations, Serving Raleigh, North Carolina.',
  keywords: 'software development company in raleigh, software development company in raleigh raleigh, software development raleigh',
  openGraph: {
    images: ogImage('Software Development Company in Raleigh | Syntecho', '/about/raleigh'),
    title: 'Software Development Company in Raleigh | Syntecho',
    description: 'Learn about Syntecho, a leading software development company dedicated to building custom software, automating operations, Serving Raleigh, North Carolina.',
    type: 'website',
    url: 'https://www.syntecho.com/about/raleigh',
  },
}

export default function AboutRaleighPage() {
  return (
    <main>
      <PageHero
        title="About Syntecho: Engineering Business Growth in Raleigh"
        description="Learn about Syntecho, a leading software development company dedicated to building custom software, automating operations, Serving Raleigh, North Carolina."
        cta={{ label: "View About", href: '/about' }}
        secondary={{ label: "Get in Touch", href: '/contact' }}
        scene="about"
      />
    </main>
  )
}
