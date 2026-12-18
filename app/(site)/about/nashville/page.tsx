import type { Metadata } from 'next'
import { PageHero } from '@/components/redesign/kit/page-hero'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/about/nashville',
  },
  title: 'Software Development Company in Nashville | Syntecho',
  description: 'Learn about Syntecho, a leading software development company dedicated to building custom software, automating operations, and int Serving Nashville, Tennessee.',
  keywords: 'software development company in nashville, software development company in nashville nashville, software development nashville',
  openGraph: {
    images: ogImage('Software Development Company in Nashville | Syntecho', '/about/nashville'),
    title: 'Software Development Company in Nashville | Syntecho',
    description: 'Learn about Syntecho, a leading software development company dedicated to building custom software, automating operations, and int Serving Nashville, Tennessee.',
    type: 'website',
    url: 'https://www.syntecho.com/about/nashville',
  },
}

export default function AboutNashvillePage() {
  return (
    <main>
      <PageHero
        title="About Syntecho: Engineering Business Growth in Nashville"
        description="Learn about Syntecho, a leading software development company dedicated to building custom software, automating operations, and int Serving Nashville, Tennessee."
        cta={{ label: "View About", href: '/about' }}
        secondary={{ label: "Get in Touch", href: '/contact' }}
        scene="about"
      />
    </main>
  )
}
