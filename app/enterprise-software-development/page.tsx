import type { Metadata } from 'next'
import { CheckCircle2, Layers, Database, BarChart3, Lock, TrendingUp, Users } from 'lucide-react'
import Link from 'next/link'
import { HeroWithAnimation } from '@/components/hero-with-animation'
import { RelatedServices, type RelatedItem } from '@/components/related-services'
import { AreasWeServe } from '@/components/areas-we-serve'
import { FadeIn } from '@/components/fade-in'
import { ArrowRight } from 'lucide-react'

export const metadata: Metadata = {
  alternates: {
    canonical: '/enterprise-software-development',
  },
  title: 'Enterprise Software Development Company | Syntecho',
  description: 'Syntecho delivers scalable, secure enterprise software solutions for large organizations. Build high-performance systems with our expert team.',
  keywords: 'enterprise software development, top software development companies, enterprise software solutions, large-scale software development, mission-critical systems',
  openGraph: {
    title: 'Enterprise Software Development Company | Syntecho',
    description: 'Syntecho delivers scalable, secure enterprise software solutions for large organizations. Build high-performance systems with our expert team.',
    type: 'website',
  },
}

const servicesOffered = [
  {
    icon: Layers,
    title: 'Enterprise Architecture',
    description: 'Design modular, API-first system architectures that support thousands of concurrent users, complex integrations, and multi-team development at scale.',
  },
  {
    icon: Database,
    title: 'Mission-Critical Systems',
    description: 'Build high-availability platforms with redundancy, failover, and 99.9% uptime SLAs for processes where downtime directly impacts business continuity.',
  },
  {
    icon: Lock,
    title: 'Enterprise Security',
    description: 'Implement role-based access control, SSO, audit logging, and compliance controls aligned with SOC 2, ISO 27001, HIPAA, and other regulatory frameworks.',
  },
  {
    icon: Users,
    title: 'Large Team Coordination',
    description: 'Structure engineering workflows, branching strategies, and release pipelines that enable distributed teams to ship reliably without coordination bottlenecks.',
  },
  {
    icon: BarChart3,
    title: 'Business Intelligence',
    description: 'Aggregate data from across your organization into centralized dashboards and reporting tools that surface actionable metrics for leadership and operations.',
  },
  {
    icon: TrendingUp,
    title: 'Legacy System Modernization',
    description: 'Re-platform outdated systems with phased migration strategies that preserve business logic while incrementally replacing brittle infrastructure with modern technology.',
  },
]

const relatedServices: RelatedItem[] = [
  {
    title: 'Custom Software Development',
    description: 'Commission purpose-built software that fits your exact workflows, integrates with your existing stack, and scales as your organization expands.',
    href: '/custom-software-development/',
  },
  {
    title: 'ERP Software Development',
    description: 'Implement or extend ERP platforms to unify finance, HR, supply chain, and operations data across your entire enterprise.',
    href: '/erp-software-development/',
  },
  {
    title: 'Cloud Migration',
    description: 'Move legacy workloads to cloud infrastructure with minimal disruption, improved resilience, and optimized costs at enterprise scale.',
    href: '/cloud-migration/',
  },
]

export default function EnterpriseSoftwareDevelopmentPage() {
  return (
    <main>
      <HeroWithAnimation
        title="Enterprise Software Development Company for Complex Systems"
        description="Syntecho builds enterprise-grade software for large organizations. Mission-critical systems with advanced security, compliance, and reliability."
        bullets={[
          'Mission-critical systems built with 99.9% uptime architecture',
          'Role-based access, audit trails, and enterprise SSO support',
          'Legacy system modernization and API-first integrations',
          'Dedicated delivery team with defined SLAs and milestones',
        ]}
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
              Enterprise Development Expertise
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
              Why Choose Enterprise Software From Syntecho
            </h2>
          </FadeIn>

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {[
              'Proven experience with large organizations',
              'Enterprise-grade security and compliance',
              'High availability and disaster recovery',
              'Scalable for thousands of concurrent users',
              'Regulated industry expertise',
              'Dedicated support and SLAs',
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
              Ready to Modernize Your Enterprise?
            </h2>
            <p className="mt-4 text-lg text-muted-foreground max-w-2xl">
              Let's discuss how enterprise software can transform your organization at scale.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3 text-base font-medium text-primary-foreground transition-all hover:bg-primary/90 hover:shadow-lg hover:shadow-primary/25"
              >
                Schedule Discovery <ArrowRight className="h-5 w-5" />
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
