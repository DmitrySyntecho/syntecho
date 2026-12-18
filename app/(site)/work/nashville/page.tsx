import type { Metadata } from 'next'
import { PageHero } from '@/components/redesign/kit/page-hero'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/work/nashville',
  },
  title: 'Custom Software Case Studies in Nashville | Syntecho',
  description: 'Custom software development, ERP integrations, and IT consulting for growing businesses. Serving Nashville, Tennessee.',
  keywords: 'custom software case studies in nashville, custom software case studies in nashville nashville, software development nashville',
  openGraph: {
    images: ogImage('Custom Software Case Studies in Nashville | Syntecho', '/work/nashville'),
    title: 'Custom Software Case Studies in Nashville | Syntecho',
    description: 'Custom software development, ERP integrations, and IT consulting for growing businesses. Serving Nashville, Tennessee.',
    type: 'website',
    url: 'https://www.syntecho.com/work/nashville',
  },
}

export default function WorkNashvillePage() {
  return (
    <main>
      <PageHero
        title="Our Work: Proven Software Solutions in Nashville"
        description="Custom software development, ERP integrations, and IT consulting for growing businesses. Serving Nashville, Tennessee."
        cta={{ label: 'View Work', href: '/work' }}
        secondary={{ label: 'Get in Touch', href: '/contact' }}
      />
    </main>
  )
}
