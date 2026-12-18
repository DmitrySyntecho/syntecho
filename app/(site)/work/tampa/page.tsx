import type { Metadata } from 'next'
import { PageHero } from '@/components/redesign/kit/page-hero'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/work/tampa',
  },
  title: 'Our Work | Custom Software Case Studies in Tampa | Syntecho',
  description: 'Custom software development, ERP integrations, and IT consulting for growing businesses. Serving Tampa, Florida.',
  keywords: 'our work  custom software case studies in tampa, our work  custom software case studies in tampa tampa, software development tampa',
  openGraph: {
    images: ogImage('Our Work | Custom Software Case Studies in Tampa | Syntecho', '/work/tampa'),
    title: 'Our Work | Custom Software Case Studies in Tampa | Syntecho',
    description: 'Custom software development, ERP integrations, and IT consulting for growing businesses. Serving Tampa, Florida.',
    type: 'website',
    url: 'https://www.syntecho.com/work/tampa',
  },
}

export default function WorkTampaPage() {
  return (
    <main>
      <PageHero
        title="Our Work: Proven Software Solutions in Tampa"
        description="Custom software development, ERP integrations, and IT consulting for growing businesses. Serving Tampa, Florida."
        cta={{ label: 'View Work', href: '/work' }}
        secondary={{ label: 'Get in Touch', href: '/contact' }}
      />
    </main>
  )
}
