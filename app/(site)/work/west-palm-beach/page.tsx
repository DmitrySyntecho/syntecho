import type { Metadata } from 'next'
import { PageHero } from '@/components/redesign/kit/page-hero'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/work/west-palm-beach',
  },
  title: 'Custom Software Case Studies in West Palm Beach | Syntecho',
  description: 'Custom software development, ERP integrations, and IT consulting for growing businesses. Serving West Palm Beach, Florida.',
  keywords: 'custom software case studies in west palm beach, custom software case studies in west palm beach west palm beach, software development west palm beach',
  openGraph: {
    images: ogImage('Custom Software Case Studies in West Palm Beach | Syntecho', '/work/west-palm-beach'),
    title: 'Custom Software Case Studies in West Palm Beach | Syntecho',
    description: 'Custom software development, ERP integrations, and IT consulting for growing businesses. Serving West Palm Beach, Florida.',
    type: 'website',
    url: 'https://www.syntecho.com/work/west-palm-beach',
  },
}

export default function WorkWestPalmBeachPage() {
  return (
    <main>
      <PageHero
        title="Our Work: Proven Software Solutions in West Palm Beach"
        description="Custom software development, ERP integrations, and IT consulting for growing businesses. Serving West Palm Beach, Florida."
        cta={{ label: 'View Work', href: '/work' }}
        secondary={{ label: 'Get in Touch', href: '/contact' }}
      />
    </main>
  )
}
