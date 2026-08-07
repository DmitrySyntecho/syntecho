import type { Metadata } from 'next'
import { CheckCircle2, Lightbulb, Users, TrendingUp, Zap, BarChart3 } from 'lucide-react'
import Link from 'next/link'
import { HeroWithAnimation } from '@/components/hero-with-animation'
import { RelatedServices, type RelatedItem } from '@/components/related-services'
import { AreasWeServe } from '@/components/areas-we-serve'
import { FadeIn } from '@/components/fade-in'
import { ArrowRight } from 'lucide-react'

export const metadata: Metadata = {
  alternates: {
    canonical: '/software-consulting',
  },
  title: 'Software Consulting Company in USA | Syntecho',
  description: "Unlock your business potential with Syntecho's software consulting in the USA. We plan, architect, and deliver complex software initiatives with precision.",
  keywords: 'software consulting, software development consulting, technology consulting, software architecture, digital transformation consulting',
  openGraph: {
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

      <section id="services" className="py-20 border-t border-border/30">
        <div className="mx-auto max-w-7xl px-6">
          <FadeIn>
            <span className="text-sm font-medium uppercase tracking-[0.2em] text-primary">
              Services
            </span>
            <h2 className="mt-4 text-3xl font-bold text-foreground text-balance">
              Software Consulting Expertise
            </h2>
          </FadeIn>

          <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {servicesOffered.map((service, idx) => {
              const Icon = service.icon
              return (
                <FadeIn key={idx} delay={idx * 0.05}>
                  <div className="rounded-xl border border-border/50 bg-background/50 p-6 h-full hover:border-primary/50 hover:bg-primary/5 transition-all">
                    <Icon className="h-10 w-10 text-primary mb-4" />
                    <h3 className="text-lg font-bold text-foreground mb-2">{service.title}</h3>
                    <p className="text-muted-foreground">{service.description}</p>
                  </div>
                </FadeIn>
              )
            })}
          </div>
        </div>
      </section>

      <section className="py-20 border-t border-border/30 bg-secondary/30">
        <div className="mx-auto max-w-7xl px-6">
          <FadeIn>
            <h2 className="text-3xl font-bold text-foreground text-balance">
              Why Choose Our Software Consulting
            </h2>
          </FadeIn>

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {[
              'Experienced software architects and strategists',
              'Vendor-agnostic recommendations',
              'Proven methodologies and frameworks',
              'Technology roadmap development',
              'Risk assessment and mitigation',
              'Team enablement and knowledge transfer',
            ].map((benefit, idx) => (
              <FadeIn key={idx} delay={idx * 0.05}>
                <div className="flex gap-4">
                  <CheckCircle2 className="h-6 w-6 text-primary shrink-0 mt-0.5" />
                  <p className="text-lg text-foreground">{benefit}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 border-t border-border/30">
        <div className="mx-auto max-w-7xl px-6">
          <FadeIn className="rounded-xl border border-border/50 bg-gradient-to-r from-primary/10 to-primary/5 p-12 md:p-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground text-balance">
              Ready for Strategic Technology Guidance?
            </h2>
            <p className="mt-4 text-lg text-muted-foreground max-w-2xl">
              Let's discuss your technology challenges and develop a strategic roadmap.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3 text-base font-medium text-primary-foreground transition-all hover:bg-primary/90 hover:shadow-lg hover:shadow-primary/25"
              >
                Schedule Consultation <ArrowRight className="h-5 w-5" />
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>

      <RelatedServices items={relatedServices} />
      <AreasWeServe
        locations={areasWeServeLocations}
        subtitle="Explore our software consulting coverage across key U.S. markets"
      />
    </main>
  )
}
