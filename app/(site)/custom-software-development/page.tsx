import type { Metadata } from 'next'
import { CheckCircle2, Code, TrendingUp, AlertCircle, BarChart3, Clock, Users, Workflow, Database } from 'lucide-react'
import { HeroWithAnimation } from '@/components/hero-with-animation'
import { RelatedServices, type RelatedItem } from '@/components/related-services'
import { AreasWeServe } from '@/components/areas-we-serve'
import { Section, FeatureGrid, Split, CheckList, CtaBand, CtaLink } from '@/components/redesign/kit/blocks'
import { BreadcrumbSchema } from '@/components/breadcrumb-schema'
import { ServiceSchema } from '@/components/service-schema'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  title: 'Custom Software Development Company | Syntecho',
  description: 'Syntecho delivers scalable enterprise software, AI-powered applications, mobile apps, and digital transformation solutions.',
  keywords: 'custom software development, custom software development company, custom software development services, custom software developer, enterprise software development, bespoke software',
  alternates: {
    canonical: '/custom-software-development',
  },
  openGraph: {
    images: ogImage('Custom Software Development Company | Syntecho', '/custom-software-development'),
    title: 'Custom Software Development Company | Syntecho',
    description: 'Syntecho delivers scalable enterprise software, AI-powered applications, mobile apps, and digital transformation solutions.',
    type: 'website',
    url: 'https://www.syntecho.com/custom-software-development',
  },
}

const problemsSolved = [
  {
    icon: AlertCircle,
    title: 'Off-the-Shelf Tools Don\'t Fit Your Operations',
    description: 'Generic software forces teams to work around the tool instead of through it — creating manual workarounds, data silos, and compounding inefficiencies.',
  },
  {
    icon: Users,
    title: 'Fragmented System Architecture',
    description: 'Disconnected point solutions that don\'t talk to each other create duplicate data entry, reconciliation overhead, and gaps in operational visibility.',
  },
  {
    icon: Database,
    title: 'Data and Workflow Chaos',
    description: 'When data lives in spreadsheets, inboxes, and siloed apps, critical processes break down — and teams waste time hunting for information instead of acting on it.',
  },
  {
    icon: Clock,
    title: 'Scaling Hits a Ceiling',
    description: 'Software that worked at 10 employees buckles at 100. Without architecture built for growth, scaling means adding headcount to patch around system limitations.',
  },
  {
    icon: TrendingUp,
    title: 'Competitive Disadvantage',
    description: 'Competitors with purpose-built systems move faster, serve customers better, and operate leaner — widening the gap every quarter you stay on generic tooling.',
  },
  {
    icon: BarChart3,
    title: 'Limited Visibility and Control',
    description: 'Without a unified system, leadership can\'t see what\'s happening across the business in real time — decisions are made on stale exports and gut instinct.',
  },
]

const softwareTypes = [
  {
    icon: Workflow,
    title: 'Operational Platform Architecture',
    description: 'Core business platforms that replace a patchwork of tools with a single, purpose-built system designed around how your operations actually run.',
  },
  {
    icon: CheckCircle2,
    title: 'Enterprise Workflow Systems',
    description: 'Structured approval chains, task routing, and process orchestration that enforce consistency and accountability across departments at scale.',
  },
  {
    icon: Users,
    title: 'Multi-Tenant Business Applications',
    description: 'SaaS-style platforms with isolated tenant environments, role-based access, and shared infrastructure — built for businesses serving multiple clients or divisions.',
  },
  {
    icon: Database,
    title: 'Data Management Platforms',
    description: 'Centralized systems for ingesting, storing, validating, and exposing business data — replacing fragmented spreadsheets and manual data handling.',
  },
  {
    icon: BarChart3,
    title: 'Executive and Operational Dashboards',
    description: 'Real-time visibility into KPIs, pipeline health, and operational metrics — giving leadership and teams the context to make faster, better-informed decisions.',
  },
  {
    icon: Code,
    title: 'API and Integration Platforms',
    description: 'Custom middleware and integration layers that connect disparate systems, automate data sync, and make your software stack behave as a coherent whole.',
  },
]

const relatedServices: RelatedItem[] = [
  {
    title: 'Web Development',
    description: 'Customer-facing web applications and portals built to complement your internal systems and serve users at scale.',
    href: '/web-development/',
  },
  {
    title: 'AI Software Development',
    description: 'Embed intelligence into your custom software — from predictive features and automation to LLM-powered workflows.',
    href: '/ai-software-development/',
  },
  {
    title: 'API Integration Services',
    description: 'Connect your custom platform to third-party tools, payment processors, and external data sources via robust API integrations.',
    href: '/it-services/',
  },
]

export default function CustomSoftwareDevelopmentPage() {
  return (
    <main>
      <ServiceSchema
        name="Custom Software Development"
        description="Syntecho is a trusted custom software development company in the USA. We deliver custom software development services, custom software developers, and enterprise solutions."
        url="/custom-software-development"
        serviceType="Custom Software Development"
      />
      
      <div className="sr-only">
        <BreadcrumbSchema currentPageTitle="Custom Software Development" />
      </div>

      <HeroWithAnimation
        title="Custom Software Development Company for Enterprise Solutions"
        description="Syntecho builds strategic custom software that gives you competitive advantage. From operational platforms to specialized business systems, we deliver solutions exactly tailored to your needs."
        bullets={[
          'Software designed around your exact business processes',
          'Scalable architecture that grows with your organization',
          'Full-stack development from database to user interface',
          'Ongoing support, maintenance, and iterative improvements',
        ]}
        primaryCTA={{ text: 'Get a Free Consultation', href: '/contact' }}
        secondaryCTA={{ text: 'See Case Studies', href: '/work' }}
        animationType="code"
      />

      <Section tone="white" kicker="The Problem" title="Why Off-the-Shelf Software Falls Short" lead="Generic platforms limit your operations and force compromises">
        <FeatureGrid items={problemsSolved.map((p) => ({ title: p.title, description: p.description }))} />
      </Section>

      <Section tone="paper" kicker="Solutions" title="Custom Software Systems We Build">
        <FeatureGrid items={softwareTypes.map((t) => ({ title: t.title, description: t.description }))} />
      </Section>

      <Split tone="white" title="Why Choose Syntecho for Custom Software" scene="custom-software">
        <CheckList
          cols={1}
          items={[
            'Deep expertise in business systems architecture',
            'End-to-end responsibility from design to deployment',
            'Scalable systems that grow with you',
            'Integration with your existing systems',
            'Long-term partnership and support',
            'Transparent process and communication',
          ]}
        />
      </Split>

      <CtaBand
        title="Ready to Build Your Custom Software?"
        text="Let's discuss how custom software can transform your operations and give you competitive advantage."
        action={<CtaLink href="/contact">Schedule a Discovery Call</CtaLink>}
        secondary={{ label: 'View Our Work', href: '/work' }}
      />

      <RelatedServices items={relatedServices} />
      <AreasWeServe />
    </main>
  )
}
