import type { Metadata } from 'next'
import { PageHero } from '@/components/redesign/kit/page-hero'
import { Section, FeatureGrid } from '@/components/redesign/kit/blocks'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/software-product-development',
  },
  title: 'Software Product Development Company | Syntecho',
  description: 'Syntecho is a trusted software product development company offering end-to-end product engineering, from ideation to launch and beyond.',
  keywords: 'software product development company',
  openGraph: {
    images: ogImage('Software Product Development Company | Syntecho', '/software-product-development'),
    title: 'Software Product Development Company | Syntecho',
    description: 'Syntecho is a trusted software product development company offering end-to-end product engineering, from ideation to launch and beyond.',
    type: 'website',
    url: 'https://www.syntecho.com/software-product-development',
  },
}

export default function SoftwareProductDevelopmentPage() {
  return (
    <main>
      <PageHero
        title="Software Product Development Company for End-to-End Engineering"
        description="Syntecho is a trusted software product development company offering end-to-end product engineering, from ideation to launch and beyond."
        cta={{ label: 'Get a Free Consultation', href: '/contact' }}
        secondary={{ label: 'View Our Work', href: '/work' }}
      />

      <Section
        tone="white"
        title="What We Offer"
        lead="Syntecho provides expert software product development services to businesses of all sizes. Our experienced team works closely with your organization to understand your goals and deliver solutions that drive measurable results."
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
