import type { Metadata } from 'next'
import { PageHero } from '@/components/redesign/kit/page-hero'

export const metadata: Metadata = {
  alternates: {
    canonical: '/contact/west-palm-beach',
  },
  title: 'Get a Free Consultation in West Palm Beach | Syntecho',
  description: 'Get in touch with Syntecho for custom software development, IT consulting, and system integration. Book a free strategy call t Serving West Palm Beach, Florida.',
  keywords: 'get a free consultation in west palm beach, get a free consultation in west palm beach west palm beach, software development west palm beach',
  openGraph: {
    title: 'Get a Free Consultation in West Palm Beach | Syntecho',
    description: 'Get in touch with Syntecho for custom software development, IT consulting, and system integration. Book a free strategy call t Serving West Palm Beach, Florida.',
    type: 'website',
    url: 'https://www.syntecho.com/contact/west-palm-beach',
  },
}

export default function ContactWestPalmBeachPage() {
  return (
    <main>
      <PageHero
        title="Contact Our Software Development Experts in West Palm Beach"
        description="Get in touch with Syntecho for custom software development, IT consulting, and system integration. Book a free strategy call t Serving West Palm Beach, Florida."
        cta={{ label: 'View Contact', href: '/contact' }}
        secondary={{ label: 'Get in Touch', href: '/contact' }}
      />
    </main>
  )
}
