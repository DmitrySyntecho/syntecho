import type { Metadata } from 'next'
import { PageHero } from '@/components/redesign/kit/page-hero'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/work/orlando',
  },
  title: 'Custom Software Case Studies in Orlando | Syntecho',
  description: 'Custom software development, ERP integrations, and IT consulting for growing businesses. Serving Orlando, Florida.',
  keywords: 'custom software case studies in orlando, custom software case studies in orlando orlando, software development orlando',
  openGraph: {
    images: ogImage('Custom Software Case Studies in Orlando | Syntecho', '/work/orlando'),
    title: 'Custom Software Case Studies in Orlando | Syntecho',
    description: 'Custom software development, ERP integrations, and IT consulting for growing businesses. Serving Orlando, Florida.',
    type: 'website',
    url: 'https://www.syntecho.com/work/orlando',
  },
}

export default function WorkOrlandoPage() {
  return (
    <main>
      <PageHero
        title="Our Work: Proven Software Solutions in Orlando"
        description="Custom software development, ERP integrations, and IT consulting for growing businesses. Serving Orlando, Florida."
        cta={{ label: 'View Work', href: '/work' }}
        secondary={{ label: 'Get in Touch', href: '/contact' }}
      />
    </main>
  )
}
