import type { Metadata } from 'next'
import { PageHero } from '@/components/redesign/kit/page-hero'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/contact/tampa',
  },
  title: 'Get a Free Consultation in Tampa | Syntecho',
  description: 'Get in touch with Syntecho for custom software development, IT consulting, and system integration. Book a free strategy call today. Serving Tampa, Florida.',
  keywords: 'get a free consultation in tampa, get a free consultation in tampa tampa, software development tampa',
  openGraph: {
    images: ogImage('Get a Free Consultation in Tampa | Syntecho', '/contact/tampa'),
    title: 'Get a Free Consultation in Tampa | Syntecho',
    description: 'Get in touch with Syntecho for custom software development, IT consulting, and system integration. Book a free strategy call today. Serving Tampa, Florida.',
    type: 'website',
    url: 'https://www.syntecho.com/contact/tampa',
  },
}

export default function ContactTampaPage() {
  return (
    <main>
      <PageHero
        title="Contact Our Software Development Experts in Tampa"
        description="Get in touch with Syntecho for custom software development, IT consulting, and system integration. Book a free strategy call today. Serving Tampa, Florida."
        cta={{ label: 'View Contact', href: '/contact' }}
        secondary={{ label: 'Get in Touch', href: '/contact' }}
      />
    </main>
  )
}
