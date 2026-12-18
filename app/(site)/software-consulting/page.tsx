import type { Metadata } from 'next'
import { CheckCircle2, Lightbulb, Users, TrendingUp, Zap, BarChart3 } from 'lucide-react'
import { HeroWithAnimation } from '@/components/hero-with-animation'
import { RelatedServices, type RelatedItem } from '@/components/related-services'
import { AreasWeServe } from '@/components/areas-we-serve'
import { Section, FeatureGrid, Split, CheckList, CtaBand, CtaLink } from '@/components/redesign/kit/blocks'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/software-consulting',
  },
  title: 'Software Consulting Company in USA | Syntecho',
  description: "Unlock your business potential with Syntecho's software consulting in the USA. We plan, architect, and deliver complex software initiatives with precision.",
  keywords: 'software consulting, software development consulting, technology consulting, software architecture, digital transformation consulting',
  openGraph: {
    images: ogImage('Software Consulting Company in USA | Syntecho', '/software-consulting'),
    title: 'Software Consulting Company in USA | Syntecho',
    description: "Unlock your business potential with Syntecho's software consulting in the USA. We plan, architect, and deliver complex software initiatives with precision.",
    type: 'website',
  },
}

const servicesOffered = [
  {
    icon: Lightbulb,
    title: 'Technology Strategy',
    description: 'Develop a multi-year technology roadmap that aligns software investments with your business objectives, growth targets, and competitive landscape.',
  },
  {
    icon: Zap,
    title: 'Software Architecture',
    description: 'Design scalable, maintainable system architectures with clear component boundaries, integration patterns, and documented decision rationale.',
  },
  {
    icon: TrendingUp,
    title: 'Digital Transformation',
    description: 'Guide your organization through adopting modern platforms, automating manual workflows, and building the digital capabilities needed to stay competitive.',
  },
  {
    icon: Users,
    title: 'Team Assessment',
    description: 'Evaluate your engineering team\'s skills, processes, and tooling to identify capability gaps and build a concrete plan for improvement.',
  },
  {
    icon: BarChart3,
    title: 'Process Optimization',
    description: 'Streamline software delivery by refining agile practices, CI/CD pipelines, sprint planning, and cross-team communication to ship faster with fewer defects.',
  },
  {
    icon: CheckCircle2,
    title: 'Technology Selection',
    description: 'Get vendor-agnostic recommendations on frameworks, cloud providers, and third-party tools based on your requirements, team skills, and long-term cost of ownership.',
  },
]

const relatedServices: RelatedItem[] = [
  {
    title: 'IT Consulting',
    description: 'Receive strategic guidance on IT infrastructure, vendor management, and technology investments that reduce risk and improve operational efficiency.',
    href: '/it-consulting/',
  },
  {
    title: 'Custom Software Development',
    description: 'Turn your consulting strategy into working software with an experienced engineering team that handles design, development, and delivery end to end.',
    href: '/',
  },
  {
    title: 'IT Services',
    description: 'Supplement your in-house capabilities with managed IT services covering support, monitoring, and ongoing maintenance of your technology stack.',
    href: '/it-services/',
  },
]

const areasWeServeLocations = [
  { name: 'Chicago', href: '/software-consulting/chicago' },
  { name: 'Cleveland', href: '/software-consulting/cleveland' },
  { name: 'Dallas', href: '/software-consulting/dallas' },
  { name: 'Houston', href: '/software-consulting/houston' },
  { name: 'New York', href: '/software-consulting/new-york' },
  { name: 'Nashville', href: '/software-consulting/nashville' },
  { name: 'Orlando', href: '/software-consulting/orlando' },
  { name: 'Raleigh', href: '/software-consulting/raleigh' },
  { name: 'Tampa', href: '/software-consulting/tampa' },
  { name: 'West Palm Beach', href: '/software-consulting/west-palm-beach' },
]

export default function SoftwareConsultingPage() {
  return (
    <main>
      <HeroWithAnimation
        title="Software Consulting Company in United States"
        description="Syntecho provides strategic software consulting that aligns technology with business goals. Expert guidance on architecture, transformation, and digital initiatives."
        bullets={['Technology assessments and architectural recommendations', 'Build-vs-buy analysis and vendor evaluation support', 'Code quality audits and technical debt remediation', 'Agile coaching and software delivery process improvement']}
        primaryCTA={{ text: 'Get a Consultation', href: '/contact' }}
        secondaryCTA={{ text: 'Learn More', href: '#services' }}
        animationType="system"
      />

      <Section id="services" tone="white" kicker="Services" title="Software Consulting Expertise">
        <FeatureGrid items={servicesOffered.map((sv) => ({ title: sv.title, description: sv.description }))} />
      </Section>

      <Split tone="paper" title="Why Choose Our Software Consulting" scene="software-consulting">
        <CheckList
          cols={1}
          items={[
            "Experienced software architects and strategists",
            "Vendor-agnostic recommendations",
            "Proven methodologies and frameworks",
            "Technology roadmap development",
            "Risk assessment and mitigation",
            "Team enablement and knowledge transfer",
          ]}
        />
      </Split>

      <CtaBand
        title="Ready for Strategic Technology Guidance?"
        text="Let's discuss your technology challenges and develop a strategic roadmap."
        action={<CtaLink href="/contact">Schedule Consultation</CtaLink>}
      />

      <RelatedServices items={relatedServices} />
      <AreasWeServe
        locations={areasWeServeLocations}
        subtitle="Explore our software consulting coverage across key U.S. markets"
      />
    </main>
  )
}
