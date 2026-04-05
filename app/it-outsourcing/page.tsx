import type { Metadata } from 'next'
import { CheckCircle2, Users, DollarSign, TrendingUp, Zap, Globe } from 'lucide-react'
import Link from 'next/link'
import { HeroWithAnimation } from '@/components/hero-with-animation'
import { RelatedServices, type RelatedItem } from '@/components/related-services'
import { AreasWeServe } from '@/components/areas-we-serve'
import { FadeIn } from '@/components/fade-in'
import { ArrowRight } from 'lucide-react'

export const metadata: Metadata = {
  alternates: {
    canonical: '/it-outsourcing',
  },
  title: 'IT Outsourcing Company | Managed IT Services | Syntecho',
  description: 'Syntecho is a reliable IT outsourcing company providing dedicated teams and managed IT services for growing businesses.',
  keywords: 'IT outsourcing, IT staffing, software staff augmentation, dedicated developer teams, IT staffing companies',
  openGraph: {
    title: 'IT Outsourcing Company | Syntecho',
    description: 'Syntecho is a reliable IT outsourcing company providing dedicated teams and managed IT services for growing businesses.',
    type: 'website',
  },
}

const servicesOffered = [
  {
    icon: Users,
    title: 'Dedicated Development Teams',
    description: 'Get a fully managed, long-term engineering team embedded in your workflows that operates on your tools, attends your standups, and delivers like an in-house unit.',
  },
  {
    icon: DollarSign,
    title: 'Staff Augmentation',
    description: 'Extend your existing team with vetted engineers and specialists who slot into your current processes and fill skill gaps without the overhead of permanent hiring.',
  },
  {
    icon: TrendingUp,
    title: 'Flexible Scaling',
    description: 'Ramp resources up during peak development phases and scale back during quieter periods, with no long-term contracts locking you into headcount you don\'t need.',
  },
  {
    icon: Globe,
    title: 'Global Talent Network',
    description: 'Access senior engineers across a wide range of technology stacks and domains, sourced from a pre-vetted global pool and matched to your specific requirements.',
  },
  {
    icon: Zap,
    title: 'Project-Based Outsourcing',
    description: 'Hand off a defined project scope to a dedicated team that handles architecture, development, testing, and delivery against agreed milestones and timelines.',
  },
  {
    icon: CheckCircle2,
    title: 'Quality Assurance',
    description: 'Embed QA engineers into your delivery pipeline to cover manual testing, automated test suites, and release validation so defects are caught before they reach production.',
  },
]

const relatedServices: RelatedItem[] = [
  {
    title: 'Custom Software Development',
    description: 'Build bespoke software solutions with an outsourced team that takes full ownership of design, development, and delivery from day one.',
    href: '/custom-software-development/',
  },
  {
    title: 'Offshore Software Development',
    description: 'Reduce development costs and access specialized expertise by partnering with offshore engineers who operate transparently in your time zone.',
    href: '/offshore-software-development/',
  },
  {
    title: 'IT Services',
    description: 'Outsource ongoing IT operations including infrastructure management, monitoring, and helpdesk support to keep your systems running reliably.',
    href: '/it-services/',
  },
]

export default function ITOutsourcingPage() {
  return (
    <main>
      <HeroWithAnimation
        title="IT Outsourcing Company for Scalable Engineering Teams"
        description="Syntecho provides IT outsourcing and staffing services with experienced developers and architects. Scale your team cost-effectively with expert talent."
        bullets={['Dedicated offshore teams that work in your timezone', 'Full development lifecycle from design to deployment', 'Transparent reporting with weekly sprints and demos', 'Scale up or down without long-term hiring commitments']}
        primaryCTA={{ text: 'Get a Quote', href: '/contact' }}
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
              IT Outsourcing & Staffing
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
              Why Choose Our IT Outsourcing Services
            </h2>
          </FadeIn>

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {[
              'Vetted and experienced IT professionals',
              'Flexible engagement models and scaling',
              'Cost-effective compared to full-time hiring',
              'Seamless integration with your team',
              'Reduced recruitment and training overhead',
              'Focus on your core business',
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
              Ready to Scale Your IT Team?
            </h2>
            <p className="mt-4 text-lg text-muted-foreground max-w-2xl">
              Let's discuss flexible staffing options to meet your technical capacity needs.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3 text-base font-medium text-primary-foreground transition-all hover:bg-primary/90 hover:shadow-lg hover:shadow-primary/25"
              >
                Get Staffing Quote <ArrowRight className="h-5 w-5" />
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
