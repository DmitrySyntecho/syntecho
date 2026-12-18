import type { Metadata } from 'next'
import { PageHero } from '@/components/redesign/kit/page-hero'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/contact/nashville',
  },
  title: 'Get a Free Consultation in Nashville | Syntecho',
  description: 'Get in touch with Syntecho for custom software development, IT consulting, and system integration. Book a free strategy call today Serving Nashville, Tennessee.',
  keywords: 'get a free consultation in nashville, get a free consultation in nashville nashville, software development nashville',
  openGraph: {
    images: ogImage('Get a Free Consultation in Nashville | Syntecho', '/contact/nashville'),
    title: 'Get a Free Consultation in Nashville | Syntecho',
    description: 'Get in touch with Syntecho for custom software development, IT consulting, and system integration. Book a free strategy call today Serving Nashville, Tennessee.',
    type: 'website',
    url: 'https://www.syntecho.com/contact/nashville',
  },
}

export default function ContactNashvillePage() {
  return (
    <main>
      <PageHero
        title="Contact Our Software Development Experts in Nashville"
        description="Get in touch with Syntecho for custom software development, IT consulting, and system integration. Book a free strategy call today Serving Nashville, Tennessee."
        cta={{ label: 'View Contact', href: '/contact' }}
        secondary={{ label: 'Get in Touch', href: '/contact' }}
      />
    </main>
  )
}
