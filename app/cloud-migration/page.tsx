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
  title: 'Cloud Migration Companies | Cloud Migration Services | Syntecho',
  description: 'Syntecho is among the best cloud migration companies in the USA offering IT service management and cloud migration services for manufacturing and enterprise businesses.',
  keywords: 'cloud migration, cloud migration company, cloud migration services, AWS migration, cloud infrastructure, cloud transformation, cloud strategy',
  openGraph: {
    title: 'Cloud Migration Companies | Cloud Migration Services | Syntecho',
    description: 'Expert cloud migration with zero downtime. Secure, planned transitions to cloud infrastructure.',
    type: 'website',
  },
}

const servicesOffered = [
  {
    icon: Cloud,
    title: 'Cloud Strategy Planning',
    description: 'Develop comprehensive cloud migration strategy aligned with your goals.',
  },
  {
    icon: Database,
    title: 'Data Migration',
    description: 'Safely migrate data with zero downtime and data integrity verification.',
  },
  {
    icon: Shield,
    title: 'Security & Compliance',
    description: 'Ensure security and regulatory compliance throughout migration.',
  },
  {
    icon: Zap,
    title: 'Application Refactoring',
    description: 'Modernize applications for cloud-native architectures.',
  },
  {
    icon: TrendingUp,
    title: 'Performance Optimization',
    description: 'Optimize cloud resources for cost and performance.',
  },
  {
    icon: CheckCircle2,
    title: 'Post-Migration Support',
    description: 'Ongoing support to ensure smooth cloud operations.',
  },
]

const relatedServices: RelatedItem[] = [
  {
    title: 'IT Services',
    description: 'Managed cloud infrastructure and support.',
    href: '/it-services/',
  },
  {
    title: 'IT Consulting',
    description: 'Cloud strategy and planning.',
    href: '/it-consulting/',
  },
  {
    title: 'Custom Software Development',
    description: 'Build cloud-native applications.',
    href: '/custom-software-development/',
  },
]

export default function CloudMigrationPage() {
  return (
    <main>
      <HeroWithAnimation
        title="Cloud Migration Companies for Secure Infrastructure Transitions"
        description="Syntecho manages your migration to the cloud with zero downtime. From planning to execution, we handle the complexity while you focus on business."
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
