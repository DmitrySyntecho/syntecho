import type { Metadata } from 'next'
import { CheckCircle2, Code, Layers, Zap, TrendingUp, Shield, AlertCircle, BarChart3, Clock, Users, Workflow, Database } from 'lucide-react'
import Link from 'next/link'
import { HeroWithAnimation } from '@/components/hero-with-animation'
import { RelatedServices, type RelatedItem } from '@/components/related-services'
import { AreasWeServe } from '@/components/areas-we-serve'
import { FadeIn } from '@/components/fade-in'
import { ArrowRight } from 'lucide-react'
import { BreadcrumbSchema } from '@/components/breadcrumb-schema'
import { ServiceSchema } from '@/components/service-schema'

export const metadata: Metadata = {
  title: 'Custom Software Development Company | Syntecho',
  description: 'Syntecho delivers scalable enterprise software, AI-powered applications, mobile apps, and digital transformation solutions.',
  keywords: 'custom software development, custom software development company, custom software development services, custom software developer, enterprise software development, bespoke software',
  alternates: {
    canonical: '/custom-software-development',
  },
  openGraph: {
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
    description: 'Syntecho delivers scalable enterprise software, AI-powered applications, mobile apps, and digital transformation solutions.',
  },
  {
    icon: Users,
    title: 'Fragmented System Architecture',
    description: 'Syntecho delivers scalable enterprise software, AI-powered applications, mobile apps, and digital transformation solutions.',
  },
  {
    icon: Database,
    title: 'Data and Workflow Chaos',
    description: 'Syntecho delivers scalable enterprise software, AI-powered applications, mobile apps, and digital transformation solutions.',
  },
  {
    icon: Clock,
    title: 'Scaling Hits a Ceiling',
    description: 'Syntecho delivers scalable enterprise software, AI-powered applications, mobile apps, and digital transformation solutions.',
  },
  {
    icon: TrendingUp,
    title: 'Competitive Disadvantage',
    description: 'Syntecho delivers scalable enterprise software, AI-powered applications, mobile apps, and digital transformation solutions.',
  },
  {
    icon: BarChart3,
    title: 'Limited Visibility and Control',
    description: 'Syntecho delivers scalable enterprise software, AI-powered applications, mobile apps, and digital transformation solutions.'s happening across your business.',
  },
]

const softwareTypes = [
  {
    icon: Workflow,
    title: 'Operational Platform Architecture',
    description: 'Syntecho delivers scalable enterprise software, AI-powered applications, mobile apps, and digital transformation solutions.',
  },
  {
    icon: CheckCircle2,
    title: 'Enterprise Workflow Systems',
    description: 'Syntecho delivers scalable enterprise software, AI-powered applications, mobile apps, and digital transformation solutions.',
  },
  {
    icon: Users,
    title: 'Multi-Tenant Business Applications',
    description: 'Syntecho delivers scalable enterprise software, AI-powered applications, mobile apps, and digital transformation solutions.',
  },
  {
    icon: Database,
    title: 'Data Management Platforms',
    description: 'Syntecho delivers scalable enterprise software, AI-powered applications, mobile apps, and digital transformation solutions.',
  },
  {
    icon: BarChart3,
    title: 'Executive and Operational Dashboards',
    description: 'Syntecho delivers scalable enterprise software, AI-powered applications, mobile apps, and digital transformation solutions.',
  },
  {
    icon: Code,
    title: 'API and Integration Platforms',
    description: 'Syntecho delivers scalable enterprise software, AI-powered applications, mobile apps, and digital transformation solutions.',
  },
]

const relatedServices: RelatedItem[] = [
  {
    title: 'Web Development',
    description: 'Syntecho delivers scalable enterprise software, AI-powered applications, mobile apps, and digital transformation solutions.',
    href: '/web-development/',
  },
  {
    title: 'AI Software Development',
    description: 'Syntecho delivers scalable enterprise software, AI-powered applications, mobile apps, and digital transformation solutions.',
    href: '/ai-software-development/',
  },
  {
    title: 'API Integration Services',
    description: 'Syntecho delivers scalable enterprise software, AI-powered applications, mobile apps, and digital transformation solutions.',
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
      
      <div className="mx-auto max-w-7xl px-6">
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

      <section className="py-20 border-t border-border/30">
        <div className="mx-auto max-w-7xl px-6">
          <FadeIn>
            <span className="text-sm font-medium uppercase tracking-[0.2em] text-primary">
              The Problem
            </span>
            <h2 className="mt-4 text-3xl font-bold text-foreground text-balance">
              Why Off-the-Shelf Software Falls Short
            </h2>
            <p className="mt-2 text-lg text-muted-foreground">
              Generic platforms limit your operations and force compromises
            </p>
          </FadeIn>

          <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {problemsSolved.map((problem, idx) => {
              const Icon = problem.icon
              return (
                <FadeIn key={idx} delay={idx * 0.05}>
                  <div className="rounded-xl border border-border/50 bg-background/50 p-6 h-full hover:border-primary/50 hover:bg-primary/5 transition-all">
                    <Icon className="h-10 w-10 text-primary mb-4" />
                    <h3 className="text-lg font-bold text-foreground mb-2">{problem.title}</h3>
                    <p className="text-muted-foreground">{problem.description}</p>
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
            <span className="text-sm font-medium uppercase tracking-[0.2em] text-primary">
              Solutions
            </span>
            <h2 className="mt-4 text-3xl font-bold text-foreground text-balance">
              Custom Software Systems We Build
            </h2>
          </FadeIn>

          <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {softwareTypes.map((type, idx) => {
              const Icon = type.icon
              return (
                <FadeIn key={idx} delay={idx * 0.05}>
                  <div className="rounded-xl border border-border/50 bg-background/50 p-6 h-full hover:border-primary/50 hover:bg-primary/5 transition-all">
                    <Icon className="h-10 w-10 text-primary mb-4" />
                    <h3 className="text-lg font-bold text-foreground mb-2">{type.title}</h3>
                    <p className="text-muted-foreground">{type.description}</p>
                  </div>
                </FadeIn>
              )
            })}
          </div>
        </div>
      </section>

      <section className="py-20 border-t border-border/30">
        <div className="mx-auto max-w-7xl px-6">
          <FadeIn>
            <h2 className="text-3xl font-bold text-foreground text-balance">
              Why Choose Syntecho for Custom Software
            </h2>
          </FadeIn>

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {[
              'Deep expertise in business systems architecture',
              'End-to-end responsibility from design to deployment',
              'Scalable systems that grow with you',
              'Integration with your existing systems',
              'Long-term partnership and support',
              'Transparent process and communication',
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
              Ready to Build Your Custom Software?
            </h2>
            <p className="mt-4 text-lg text-muted-foreground max-w-2xl">
              Let's discuss how custom software can transform your operations and give you competitive advantage.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3 text-base font-medium text-primary-foreground transition-all hover:bg-primary/90 hover:shadow-lg hover:shadow-primary/25"
              >
                Schedule a Discovery Call <ArrowRight className="h-5 w-5" />
              </Link>
              <Link
                href="/work"
                className="inline-flex items-center gap-2 rounded-xl border border-primary/50 px-6 py-3 text-base font-medium text-foreground transition-all hover:bg-primary/10"
              >
                View Our Work
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>

      <RelatedServices items={relatedServices} />
      <AreasWeServe />
    </main>
  )
}
