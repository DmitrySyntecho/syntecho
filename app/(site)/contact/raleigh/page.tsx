import type { Metadata } from 'next'
import { PageHero } from '@/components/redesign/kit/page-hero'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/contact/raleigh',
  },
  title: 'Get a Free Consultation in Raleigh | Syntecho',
  description: 'Get in touch with Syntecho for custom software development, IT consulting, and system integration. Book a free strategy call to Serving Raleigh, North Carolina.',
  keywords: 'get a free consultation in raleigh, get a free consultation in raleigh raleigh, software development raleigh',
  openGraph: {
    images: ogImage('Get a Free Consultation in Raleigh | Syntecho', '/contact/raleigh'),
    title: 'Get a Free Consultation in Raleigh | Syntecho',
    description: 'Get in touch with Syntecho for custom software development, IT consulting, and system integration. Book a free strategy call to Serving Raleigh, North Carolina.',
    type: 'website',
    url: 'https://www.syntecho.com/contact/raleigh',
  },
}

export default function ContactRaleighPage() {
  return (
    <main>
      <PageHero
        title="Contact Our Software Development Experts in Raleigh"
        description="Get in touch with Syntecho for custom software development, IT consulting, and system integration. Book a free strategy call to Serving Raleigh, North Carolina."
        cta={{ label: 'View Contact', href: '/contact' }}
        secondary={{ label: 'Get in Touch', href: '/contact' }}
      />
    </main>
  )
}
