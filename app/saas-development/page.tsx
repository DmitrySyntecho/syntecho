import type { Metadata } from 'next'
import { CheckCircle2, Cloud, Zap, BarChart3, Users, Lock, TrendingUp } from 'lucide-react'
import Link from 'next/link'
import { HeroWithAnimation } from '@/components/hero-with-animation'
import { RelatedServices, type RelatedItem } from '@/components/related-services'
import { AreasWeServe } from '@/components/areas-we-serve'
import { FadeIn } from '@/components/fade-in'
import { ArrowRight } from 'lucide-react'

export const metadata: Metadata = {
  title: 'SaaS Development Company | Syntecho',
  description: 'Syntecho is a trusted SaaS development company building scalable, secure, and high-performance software as a service platforms.',
  keywords: 'SaaS development, SaaS development company, SaaS application development, SaaS software development, cloud application development, hire SaaS developer',
  alternates: {
    canonical: '/saas-development',
  },
  openGraph: {
    title: 'SaaS Development Company | Syntecho',
    description: 'Syntecho is a trusted SaaS development company building scalable, secure, and high-performance software as a service platforms.',
    type: 'website',
    url: 'https://www.syntecho.com/saas-development',
  },
}

const servicesOffered = [
  {
    icon: Cloud,
    title: 'SaaS Architecture Design',
    description: 'Syntecho is a trusted SaaS development company building scalable, secure, and high-performance software as a service platforms.',
  },
  {
    icon: Zap,
    title: 'SaaS MVP Development',
    description: 'Syntecho is a trusted SaaS development company building scalable, secure, and high-performance software as a service platforms.',
  },
  {
    icon: Users,
    title: 'Multi-Tenant Infrastructure',
    description: 'Syntecho is a trusted SaaS development company building scalable, secure, and high-performance software as a service platforms.',
  },
  {
    icon: Lock,
    title: 'Security & Compliance',
    description: 'Syntecho is a trusted SaaS development company building scalable, secure, and high-performance software as a service platforms.',
  },
  {
    icon: BarChart3,
    title: 'Analytics & Billing',
    description: 'Syntecho is a trusted SaaS development company building scalable, secure, and high-performance software as a service platforms.',
  },
  {
    icon: TrendingUp,
    title: 'Growth & Scaling',
    description: 'Syntecho is a trusted SaaS development company building scalable, secure, and high-performance software as a service platforms.',
  },
]

const relatedServices: RelatedItem[] = [
  {
    title: 'Custom Software Development',
    description: 'Syntecho is a trusted SaaS development company building scalable, secure, and high-performance software as a service platforms.',
    href: '/custom-software-development/',
  },
  {
    title: 'Web Development',
    description: 'Syntecho is a trusted SaaS development company building scalable, secure, and high-performance software as a service platforms.',
    href: '/web-development/',
  },
  {
    title: 'Cloud Migration',
    description: 'Syntecho is a trusted SaaS development company building scalable, secure, and high-performance software as a service platforms.',
    href: '/cloud-migration/',
  },
]

export default function SaaSDevelopmentPage() {
  return (
    <main>
      <HeroWithAnimation
        title="SaaS Development Company for Scalable Cloud Products"
        description="Syntecho builds cloud-native SaaS platforms that scale. From MVP to millions of users, we handle architecture, security, compliance, and growth infrastructure."
        bullets={[
          'Multi-tenant architecture built for high-volume scale',
          'Subscription billing, usage metering, and plan management',
          'SOC 2 compliance, RBAC, and enterprise security standards',
          'CI/CD pipelines for fast, reliable continuous deployment',
        ]}
        primaryCTA={{ text: 'Get a Quote', href: '/contact' }}
        secondaryCTA={{ text: 'View Portfolio', href: '/work' }}
        animationType="cloud"
      />

      <section id="services" className="py-20 border-t border-border/30">
        <div className="mx-auto max-w-7xl px-6">
          <FadeIn>
            <span className="text-sm font-medium uppercase tracking-[0.2em] text-primary">
              Services
            </span>
            <h2 className="mt-4 text-3xl font-bold text-foreground text-balance">
              SaaS Development Expertise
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
              Why Choose Our SaaS Development
            </h2>
          </FadeIn>

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {[
              'SaaS-specific architecture and best practices',
              'Scalable from day one',
              'Built-in security and compliance',
              'Recurring revenue model integration',
              'Migration support for growth',
              'Ongoing technical support',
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
              Ready to Build Your SaaS Platform?
            </h2>
            <p className="mt-4 text-lg text-muted-foreground max-w-2xl">
              Let's discuss your SaaS vision and build a platform that scales with your business.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3 text-base font-medium text-primary-foreground transition-all hover:bg-primary/90 hover:shadow-lg hover:shadow-primary/25"
              >
                Start Building <ArrowRight className="h-5 w-5" />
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
