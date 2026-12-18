import type { Metadata } from 'next'
import { PageHero } from '@/components/redesign/kit/page-hero'

export const metadata: Metadata = {
  alternates: {
    canonical: '/work/raleigh',
  },
  title: 'Custom Software Case Studies in Raleigh | Syntecho',
  description: 'Custom software development, ERP integrations, and IT consulting for growing businesses. Serving Raleigh, North Carolina.',
  keywords: 'custom software case studies in raleigh, custom software case studies in raleigh raleigh, software development raleigh',
  openGraph: {
    title: 'Custom Software Case Studies in Raleigh | Syntecho',
    description: 'Custom software development, ERP integrations, and IT consulting for growing businesses. Serving Raleigh, North Carolina.',
    type: 'website',
    url: 'https://www.syntecho.com/work/raleigh',
  },
}

export default function WorkRaleighPage() {
  return (
    <main>
      <PageHero
        title="Our Work: Proven Software Solutions in Raleigh"
        description="Custom software development, ERP integrations, and IT consulting for growing businesses. Serving Raleigh, North Carolina."
        cta={{ label: 'View Work', href: '/work' }}
        secondary={{ label: 'Get in Touch', href: '/contact' }}
      />
    </main>
  )
}
