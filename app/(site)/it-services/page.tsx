import type { Metadata } from 'next'
import { Users, Shield, Zap, BarChart3, Headphones, Lock } from 'lucide-react'
import { HeroWithAnimation } from '@/components/hero-with-animation'
import { RelatedServices, type RelatedItem } from '@/components/related-services'
import { AreasWeServe } from '@/components/areas-we-serve'
import { Section, FeatureGrid, Split, CheckList, CtaBand, CtaLink } from '@/components/redesign/kit/blocks'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  title: 'IT Company & IT Consulting Services | Syntecho',
  description: 'Syntecho is a trusted IT company providing expert IT consulting, IT support, and managed IT services for businesses of all sizes. Get a free consultation today.',
  keywords: 'IT services, IT consulting, managed IT services, IT support, IT infrastructure, technology consulting',
  alternates: {
    canonical: '/it-services',
  },
  openGraph: {
    images: ogImage('IT Company & IT Consulting Services | Syntecho', '/it-services'),
    title: 'IT Company & IT Consulting Services | Syntecho',
    description: 'Syntecho is a trusted IT company providing expert IT consulting, IT support, and managed IT services for businesses of all sizes. Get a free consultation today.',
    type: 'website',
    url: 'https://www.syntecho.com/it-services',
  },
}

const servicesOffered = [
  {
    icon: Shield,
    title: 'Managed IT Services',
    description: 'We take full ownership of your IT environment—handling maintenance, patching, and monitoring—so your team can focus on business goals instead of technical issues.',
  },
  {
    icon: Zap,
    title: 'Cloud Infrastructure',
    description: 'We design, deploy, and manage scalable cloud environments on AWS, Azure, and GCP, helping you cut costs and improve reliability as your workloads grow.',
  },
  {
    icon: Lock,
    title: 'IT Security',
    description: 'We protect your business with endpoint security, threat monitoring, and compliance controls that guard against breaches and keep sensitive data secure.',
  },
  {
    icon: Users,
    title: 'IT Staffing',
    description: 'We provide vetted IT professionals on a contract or permanent basis, giving you immediate access to the specialized skills your projects require.',
  },
  {
    icon: Headphones,
    title: '24/7 IT Support',
    description: 'Our help desk is available around the clock to resolve technical issues quickly, with guaranteed SLA response times and on-site support when needed.',
  },
  {
    icon: BarChart3,
    title: 'IT Strategy & Planning',
    description: 'We work alongside your leadership to build a technology roadmap aligned with your business objectives, ensuring every IT investment drives measurable value.',
  },
]

const relatedServices: RelatedItem[] = [
  {
    title: 'IT Consulting',
    description: 'Expert technology advisors who assess your current environment and build a strategic roadmap to reduce costs, improve performance, and support growth.',
    href: '/it-consulting/',
  },
  {
    title: 'Cloud Migration',
    description: 'Planned, low-risk migration of your workloads to the cloud with architecture design, data transfer, and post-migration optimization included.',
    href: '/cloud-migration/',
  },
  {
    title: 'Software Development',
    description: 'Custom software built to your specifications—from internal tools and integrations to full-scale web and mobile applications.',
    href: '/',
  },
]

export default function ITServicesPage() {
  return (
    <main>
      <HeroWithAnimation
        title="IT Company Delivering Managed Services & Strategic Consulting"
        description="Syntecho is a trusted IT company providing expert IT consulting, IT support, and managed IT services. Scale your operations with enterprise-grade technology solutions."
        bullets={[
          'Managed IT support with guaranteed SLA response times',
          'Proactive monitoring to prevent issues before they happen',
          'Help desk and on-site support for your entire team',
          'IT strategy consulting to guide your technology decisions',
        ]}
        primaryCTA={{ text: 'Get a Quote', href: '/contact' }}
        secondaryCTA={{ text: 'Learn More', href: '#services' }}
        animationType="system"
      />

      <Section id="services" tone="white" kicker="What We Do" title="Comprehensive IT Services" lead="End-to-end technology solutions for growing businesses">
        <FeatureGrid items={servicesOffered.map((sv) => ({ title: sv.title, description: sv.description }))} />
      </Section>

      <Split tone="paper" kicker="Why Choose Us" title="IT Services Built for Business Growth" scene="it-services">
        <CheckList
          cols={1}
          items={[
            'Experienced team of certified IT professionals',
            '24/7 monitoring and support included',
            'Proactive maintenance reduces downtime',
            'Scalable solutions grow with your business',
            'Security and compliance built-in',
            'Transparent reporting and communication',
          ]}
        />
      </Split>

      <CtaBand
        title="Ready to Modernize Your IT Infrastructure?"
        text="Let's discuss how our IT services can optimize your technology stack and reduce costs."
        action={<CtaLink href="/contact">Schedule a Consultation</CtaLink>}
        secondary={{ label: 'Explore IT Consulting', href: '/it-consulting/' }}
      />

      {/* Related Services */}
      <RelatedServices items={relatedServices} />

      {/* Areas We Serve */}
      <AreasWeServe />
    </main>
  )
}
