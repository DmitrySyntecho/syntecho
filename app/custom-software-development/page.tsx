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
  description: 'Syntecho is a trusted custom software development company in the USA. We deliver custom software development services, custom software developers, and enterprise solutions.',
  keywords: 'custom software development, custom software development company, custom software development services, custom software developer, enterprise software development, bespoke software',
  alternates: {
    canonical: '/custom-software-development',
  },
  openGraph: {
    title: 'Custom Software Development Company | Syntecho',
    description: 'Syntecho is a trusted custom software development company in the USA. We deliver custom software development services, custom software developers, and enterprise solutions.',
    type: 'website',
    url: 'https://syntecho.com/custom-software-development',
  },
}

const problemsSolved = [
  {
    icon: AlertCircle,
    title: 'Off-the-Shelf Tools Don\'t Fit Your Operations',
    description: 'Generic platforms force compromises. You either bend your business to fit the software or accept manual workarounds.',
  },
  {
    icon: Users,
    title: 'Fragmented System Architecture',
    description: 'Your tech stack is a collection of disconnected tools. Data silos, manual handoffs, and no unified operational visibility.',
  },
  {
    icon: Database,
    title: 'Data and Workflow Chaos',
    description: 'Information lives in multiple systems with inconsistent versions. Teams work around disconnects with spreadsheets and email.',
  },
  {
    icon: Clock,
    title: 'Scaling Hits a Ceiling',
    description: 'Manual processes break as you grow. Generic platforms become liabilities rather than assets.',
  },
  {
    icon: TrendingUp,
    title: 'Competitive Disadvantage',
    description: 'Competitors running on optimized custom systems move faster than you on generic platforms.',
  },
  {
    icon: BarChart3,
    title: 'Limited Visibility and Control',
    description: 'You lack unified dashboards, operational control, and real-time visibility into what\'s happening across your business.',
  },
]

const softwareTypes = [
  {
    icon: Workflow,
    title: 'Operational Platform Architecture',
    description: 'Strategic custom software systems that serve as your operational hub. Multiple teams, connected workflows, unified data model.',
  },
  {
    icon: CheckCircle2,
    title: 'Enterprise Workflow Systems',
    description: 'Complex software managing multiple departments, workflows, approvals, and integrations across your entire organization.',
  },
  {
    icon: Users,
    title: 'Multi-Tenant Business Applications',
    description: 'Scalable platforms serving your internal teams, customers, vendors, and partners. Security, role management, and customization built in.',
  },
  {
    icon: Database,
    title: 'Data Management Platforms',
    description: 'Systems for data ingestion, transformation, storage, and reporting. Real-time synchronization and unified data access.',
  },
  {
    icon: BarChart3,
    title: 'Executive and Operational Dashboards',
    description: 'Strategic reporting and analytics platforms pulling from multiple systems. KPI tracking, forecasting, and real-time business intelligence.',
  },
  {
    icon: Code,
    title: 'API and Integration Platforms',
    description: 'Middleware solutions connecting your entire technology stack. APIs, webhooks, and real-time data synchronization.',
  },
]

const relatedServices: RelatedItem[] = [
  {
    title: 'Web Development',
    description: 'Build customer-facing web applications.',
    href: '/web-development/',
  },
  {
    title: 'AI Software Development',
    description: 'Add AI and automation to your systems.',
    href: '/ai-software-development/',
  },
  {
    title: 'API Integration Services',
    description: 'Connect your custom systems with others.',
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
