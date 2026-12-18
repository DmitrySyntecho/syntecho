import type { Metadata } from 'next'
import { PageHero } from '@/components/redesign/kit/page-hero'
import { Section, FeatureGrid } from '@/components/redesign/kit/blocks'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/edtech-software-development',
  },
  title: 'EdTech Software Development Company | Syntecho',
  description: 'EdTech software development company building custom LMS platforms, student portals, assessments, and e-learning products for growing teams at scale.',
  keywords: 'edtech software development company',
  openGraph: {
    images: ogImage('EdTech Software Development Company | Syntecho', '/edtech-software-development'),
    title: 'EdTech Software Development Company | Syntecho',
    description: 'EdTech software development company building custom LMS platforms, student portals, assessments, and e-learning products for growing teams at scale.',
    type: 'website',
    url: 'https://www.syntecho.com/edtech-software-development',
  },
}

export default function EdtechSoftwareDevelopmentPage() {
  return (
    <main>
      <PageHero
        title="EdTech Software Development Company for Digital Learning Solutions"
        description="Syntecho is a trusted EdTech software development company offering custom e-learning platforms, LMS development, and educational technology solutions."
        cta={{ label: 'Get a Free Consultation', href: '/contact' }}
        secondary={{ label: 'View Our Work', href: '/work' }}
        scene="education"
      />

      <Section
        tone="white"
        title="What We Offer"
        lead="Syntecho provides expert edtech software development services to businesses of all sizes. Our experienced team works closely with your organization to understand your goals and deliver solutions that drive measurable results."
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
            { title: 'Custom Software Development', description: 'Enterprise software built for your business', href: '/' },
            { title: 'IT Consulting', description: 'Strategic technology guidance', href: '/it-consulting' },
            { title: 'AI Software Development', description: 'Intelligent automation solutions', href: '/ai-software-development' },
            { title: 'Web Development', description: 'Scalable web platforms', href: '/web-development' },
          ]}
        />
      </Section>
    </main>
  )
}
