import type { Metadata } from 'next'
import { PageHero } from '@/components/redesign/kit/page-hero'
import { Section, FeatureGrid } from '@/components/redesign/kit/blocks'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/dedicated-development-team',
  },
  title: 'Dedicated Development Team | Dedicated Software Team | Syntecho',
  description: 'Syntecho provides dedicated development teams for businesses that need skilled software engineers, designers, and QA specialists on demand.',
  keywords: 'dedicated development team  dedicated software team',
  openGraph: {
    images: ogImage('Dedicated Development Team | Dedicated Software Team | Syntecho', '/dedicated-development-team'),
    title: 'Dedicated Development Team | Dedicated Software Team | Syntecho',
    description: 'Syntecho provides dedicated development teams for businesses that need skilled software engineers, designers, and QA specialists on demand.',
    type: 'website',
    url: 'https://www.syntecho.com/dedicated-development-team',
  },
}

export default function DedicatedDevelopmentTeamPage() {
  return (
    <main>
      <PageHero
        title="Dedicated Development Team for Scalable Software Projects"
        description="Syntecho provides dedicated development teams for businesses that need skilled software engineers, designers, and QA specialists on demand."
        cta={{ label: 'Get a Free Consultation', href: '/contact' }}
        secondary={{ label: 'View Our Work', href: '/work' }}
        scene="dedicated-team"
      />

      <Section
        tone="white"
        title="What We Offer"
        lead="Syntecho provides expert dedicated development team services to businesses of all sizes. Our experienced team works closely with your organization to understand your goals and deliver solutions that drive measurable results."
      />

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
