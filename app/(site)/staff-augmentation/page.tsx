import type { Metadata } from 'next'
import { PageHero } from '@/components/redesign/kit/page-hero'
import { Section, FeatureGrid, Split } from '@/components/redesign/kit/blocks'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/staff-augmentation',
  },
  title: 'IT Staff Augmentation Services | Staff Augmentation | Syntecho',
  description: 'Syntecho provides IT staff augmentation services to help businesses quickly scale their development teams with skilled engineers and specialists.',
  keywords: 'it staff augmentation services  staff augmentation',
  openGraph: {
    images: ogImage('IT Staff Augmentation Services | Staff Augmentation | Syntecho', '/staff-augmentation'),
    title: 'IT Staff Augmentation Services | Staff Augmentation | Syntecho',
    description: 'Syntecho provides IT staff augmentation services to help businesses quickly scale their development teams with skilled engineers and specialists.',
    type: 'website',
    url: 'https://www.syntecho.com/staff-augmentation',
  },
}

export default function StaffAugmentationPage() {
  return (
    <main>
      <PageHero
        title="IT Staff Augmentation Services for Scalable Tech Teams"
        description="Syntecho provides IT staff augmentation services to help businesses quickly scale their development teams with skilled engineers and specialists."
        cta={{ label: 'Get a Free Consultation', href: '/contact' }}
        secondary={{ label: 'View Our Work', href: '/work' }}
        scene="staff-augmentation"
      />

      <Split tone="white" title="What We Offer" scene="dedicated-team">
        <p>Syntecho provides expert staff augmentation services to businesses of all sizes. Our experienced team works closely with your organization to understand your goals and deliver solutions that drive measurable results.</p>
      </Split>

      <Section tone="paper" title="Why Choose Syntecho">
        <FeatureGrid
          items={[
            { title: 'Experienced Team', description: 'Senior engineers and consultants with deep domain expertise.' },
            { title: 'Proven Process', description: 'Structured delivery with clear milestones and regular communication.' },
            { title: 'Full Ownership', description: 'You own all code and intellectual property.' },
            { title: 'Scalable Solutions', description: 'Built to grow with your business.' },
            { title: 'Ongoing Support', description: 'We remain your partner long after launch.' },
          ]}
        />
      </Section>

      <Section tone="white" title="Related Services">
        <FeatureGrid
          cols={2}
          items={[
            { title: 'Custom Software Development', description: 'Enterprise software built for your business', href: '/custom-software-development' },
            { title: 'IT Consulting', description: 'Strategic technology guidance', href: '/it-consulting' },
            { title: 'AI Software Development', description: 'Intelligent automation solutions', href: '/ai-software-development' },
            { title: 'Web Development', description: 'Scalable web platforms', href: '/web-development' },
          ]}
        />
      </Section>
    </main>
  )
}
