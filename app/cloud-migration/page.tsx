import type { Metadata } from 'next'
import { CheckCircle2, Cloud, Database, Zap, Shield, TrendingUp } from 'lucide-react'
import Link from 'next/link'
import { HeroWithAnimation } from '@/components/hero-with-animation'
import { RelatedServices, type RelatedItem } from '@/components/related-services'
import { AreasWeServe } from '@/components/areas-we-serve'
import { FadeIn } from '@/components/fade-in'
import { ArrowRight } from 'lucide-react'

export const metadata: Metadata = {
  alternates: {
    canonical: '/cloud-migration',
  },
  title: 'Cloud Migration Services Company | Syntecho',
  description: 'Syntecho offers end-to-end cloud migration services to help businesses move securely to AWS, Azure, or Google Cloud.',
  keywords: 'cloud migration, cloud migration company, cloud migration services, AWS migration, cloud infrastructure, cloud transformation, cloud strategy',
  openGraph: {
    title: 'Cloud Migration Services Company | Syntecho',
    description: 'Syntecho offers end-to-end cloud migration services to help businesses move securely to AWS, Azure, or Google Cloud.',
    type: 'website',
  },
}

const servicesOffered = [
  {
    icon: Cloud,
    title: 'Cloud Strategy Planning',
    description: 'Syntecho offers end-to-end cloud migration services to help businesses move securely to AWS, Azure, or Google Cloud.',
  },
  {
    icon: Database,
    title: 'Data Migration',
    description: 'Syntecho offers end-to-end cloud migration services to help businesses move securely to AWS, Azure, or Google Cloud.',
  },
  {
    icon: Shield,
    title: 'Security & Compliance',
    description: 'Syntecho offers end-to-end cloud migration services to help businesses move securely to AWS, Azure, or Google Cloud.',
  },
  {
    icon: Zap,
    title: 'Application Refactoring',
    description: 'Syntecho offers end-to-end cloud migration services to help businesses move securely to AWS, Azure, or Google Cloud.',
  },
  {
    icon: TrendingUp,
    title: 'Performance Optimization',
    description: 'Syntecho offers end-to-end cloud migration services to help businesses move securely to AWS, Azure, or Google Cloud.',
  },
  {
    icon: CheckCircle2,
    title: 'Post-Migration Support',
    description: 'Syntecho offers end-to-end cloud migration services to help businesses move securely to AWS, Azure, or Google Cloud.',
  },
]

const relatedServices: RelatedItem[] = [
  {
    title: 'IT Services',
    description: 'Syntecho offers end-to-end cloud migration services to help businesses move securely to AWS, Azure, or Google Cloud.',
    href: '/it-services/',
  },
  {
    title: 'IT Consulting',
    description: 'Syntecho offers end-to-end cloud migration services to help businesses move securely to AWS, Azure, or Google Cloud.',
    href: '/it-consulting/',
  },
  {
    title: 'Custom Software Development',
    description: 'Syntecho offers end-to-end cloud migration services to help businesses move securely to AWS, Azure, or Google Cloud.',
    href: '/custom-software-development/',
  },
]

export default function CloudMigrationPage() {
  return (
    <main>
      <HeroWithAnimation
        title="Cloud Migration Company for Secure Infrastructure Transitions"
        description="Syntecho manages your migration to the cloud with zero downtime. From planning to execution, we handle the complexity while you focus on business."
        bullets={[
          'Zero-downtime migration with full rollback planning',
          'AWS, Azure & Google Cloud certified architecture',
          'Security hardening and compliance configuration',
          'Cost optimization and right-sizing for your workloads',
        ]}
        primaryCTA={{ text: 'Get a Quote', href: '/contact' }}
        secondaryCTA={{ text: 'Learn Strategy', href: '/it-consulting/' }}
        animationType="cloud"
      />

      <section id="services" className="py-20 border-t border-border/30">
        <div className="mx-auto max-w-7xl px-6">
          <FadeIn>
            <span className="text-sm font-medium uppercase tracking-[0.2em] text-primary">
              Services
            </span>
            <h2 className="mt-4 text-3xl font-bold text-foreground text-balance">
              Cloud Migration Expertise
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
              Why Choose Our Cloud Migration Services
            </h2>
          </FadeIn>

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {[
              'Proven cloud migration methodology',
              'Zero downtime migration execution',
              'Expert technical team',
              'AWS, Azure, and Google Cloud expertise',
              'Security and compliance verified',
              'Cost optimization from day one',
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
              Ready to Migrate to the Cloud?
            </h2>
            <p className="mt-4 text-lg text-muted-foreground max-w-2xl">
              Let's plan your cloud migration strategy and execute a seamless transition.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3 text-base font-medium text-primary-foreground transition-all hover:bg-primary/90 hover:shadow-lg hover:shadow-primary/25"
              >
                Plan Migration <ArrowRight className="h-5 w-5" />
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
