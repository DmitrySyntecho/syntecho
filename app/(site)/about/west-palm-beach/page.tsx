import type { Metadata } from 'next'
import { PageHero } from '@/components/redesign/kit/page-hero'

export const metadata: Metadata = {
  alternates: {
    canonical: '/about/west-palm-beach',
  },
  title: 'Software Development Company in West Palm Beach | Syntecho',
  description: 'Learn about Syntecho, a leading software development company dedicated to building custom software, automating operations, and Serving West Palm Beach, Florida.',
  keywords: 'software development company in west palm beach, software development company in west palm beach west palm beach, software development west palm beach',
  openGraph: {
    title: 'Software Development Company in West Palm Beach | Syntecho',
    description: 'Learn about Syntecho, a leading software development company dedicated to building custom software, automating operations, and Serving West Palm Beach, Florida.',
    type: 'website',
    url: 'https://www.syntecho.com/about/west-palm-beach',
  },
}

export default function AboutWestPalmBeachPage() {
  return (
    <main>
      <PageHero
        title="About Syntecho: Engineering Business Growth in West Palm Beach"
        description="Learn about Syntecho, a leading software development company dedicated to building custom software, automating operations, and Serving West Palm Beach, Florida."
        cta={{ label: "View About", href: '/about' }}
        secondary={{ label: "Get in Touch", href: '/contact' }}
        scene="about"
      />
    </main>
  )
}
