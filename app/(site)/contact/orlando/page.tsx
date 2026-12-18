import type { Metadata } from 'next'
import { PageHero } from '@/components/redesign/kit/page-hero'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/contact/orlando',
  },
  title: 'Get a Free Consultation in Orlando | Syntecho',
  description: 'Get in touch with Syntecho for custom software development, IT consulting, and system integration. Book a free strategy call today. Serving Orlando, Florida.',
  keywords: 'get a free consultation in orlando, get a free consultation in orlando orlando, software development orlando',
  openGraph: {
    images: ogImage('Get a Free Consultation in Orlando | Syntecho', '/contact/orlando'),
    title: 'Get a Free Consultation in Orlando | Syntecho',
    description: 'Get in touch with Syntecho for custom software development, IT consulting, and system integration. Book a free strategy call today. Serving Orlando, Florida.',
    type: 'website',
    url: 'https://www.syntecho.com/contact/orlando',
  },
}

export default function ContactOrlandoPage() {
  return (
    <main>
      <PageHero
        title="Contact Our Software Development Experts in Orlando"
        description="Get in touch with Syntecho for custom software development, IT consulting, and system integration. Book a free strategy call today. Serving Orlando, Florida."
        cta={{ label: 'View Contact', href: '/contact' }}
        secondary={{ label: 'Get in Touch', href: '/contact' }}
      />
    </main>
  )
}
