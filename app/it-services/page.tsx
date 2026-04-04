import type { Metadata } from 'next'
import { ArrowRight, CheckCircle2, Users, Shield, TrendingUp, Zap, BarChart3, Headphones, Lock } from 'lucide-react'
import Link from 'next/link'
import { HeroWithAnimation } from '@/components/hero-with-animation'
import { RelatedServices, type RelatedItem } from '@/components/related-services'
import { AreasWeServe } from '@/components/areas-we-serve'
import { FadeIn } from '@/components/fade-in'

export const metadata: Metadata = {
  title: 'IT Company & IT Consulting Services | Syntecho',
  description: 'Syntecho is a trusted IT company providing expert IT consulting, IT support, and managed IT services for businesses of all sizes. Get a free consultation today.',
  keywords: 'IT services, IT consulting, managed IT services, IT support, IT infrastructure, technology consulting',
  alternates: {
    canonical: '/it-services',
  },
  openGraph: {
    title: 'IT Company & IT Consulting Services | Syntecho',
    description: 'Syntecho is a trusted IT company providing expert IT consulting, IT support, and managed IT services for businesses of all sizes. Get a free consultation today.',
    type: 'website',
    url: 'https://www.syntecho.com/it-services',
  },
}

const servicesOffered = [
  {
    icon: Shield,
    title: 'Managed IT Services',
    description: 'Syntecho is a trusted IT company providing expert IT consulting, IT support, and managed IT services for businesses of all sizes. Get a free consultation today.',
  },
  {
    icon: Zap,
    title: 'Cloud Infrastructure',
    description: 'Syntecho is a trusted IT company providing expert IT consulting, IT support, and managed IT services for businesses of all sizes. Get a free consultation today.',
  },
  {
    icon: Lock,
    title: 'IT Security',
    description: 'Syntecho is a trusted IT company providing expert IT consulting, IT support, and managed IT services for businesses of all sizes. Get a free consultation today.',
  },
  {
    icon: Users,
    title: 'IT Staffing',
    description: 'Syntecho is a trusted IT company providing expert IT consulting, IT support, and managed IT services for businesses of all sizes. Get a free consultation today.',
  },
  {
    icon: Headphones,
    title: '24/7 IT Support',
    description: 'Syntecho is a trusted IT company providing expert IT consulting, IT support, and managed IT services for businesses of all sizes. Get a free consultation today.',
  },
  {
    icon: BarChart3,
    title: 'IT Strategy & Planning',
    description: 'Syntecho is a trusted IT company providing expert IT consulting, IT support, and managed IT services for businesses of all sizes. Get a free consultation today.',
  },
]

const relatedServices: RelatedItem[] = [
  {
    title: 'IT Consulting',
    description: 'Syntecho is a trusted IT company providing expert IT consulting, IT support, and managed IT services for businesses of all sizes. Get a free consultation today.',
    href: '/it-consulting/',
  },
  {
    title: 'Cloud Migration',
    description: 'Syntecho is a trusted IT company providing expert IT consulting, IT support, and managed IT services for businesses of all sizes. Get a free consultation today.',
    href: '/cloud-migration/',
  },
  {
    title: 'Software Development',
    description: 'Syntecho is a trusted IT company providing expert IT consulting, IT support, and managed IT services for businesses of all sizes. Get a free consultation today.',
    href: '/custom-software-development/',
  },
]

export default function ITServicesPage() {
  return (
    <main>
      {/* Hero */}
      <HeroWithAnimation
        title="IT Company Delivering Managed Services & Strategic Consulting"
        description="Syntecho is a trusted IT company providing expert IT consulting, IT support, and managed IT services. Scale your operations with enterprise-grade technology solutions."
        bullets={[
          'Managed IT support with guaranteed SLA response times',
          'Proactive monitoring to prevent issues before they happen',
          'Help desk and on-site support for your entire team',
          'IT strategy consulting to guide your technology decisions',
        ]}
        primaryCTA={{ text: 'Get a Quote', href: '/contact' }}
        secondaryCTA={{ text: 'Learn More', href: '#services' }}
        animationType="system"
      />

      {/* Services Offered */}
      <section id="services" className="py-20 border-t border-border/30">
        <div className="mx-auto max-w-7xl px-6">
          <FadeIn>
            <span className="text-sm font-medium uppercase tracking-[0.2em] text-primary">
              What We Do
            </span>
            <h2 className="mt-4 text-3xl font-bold text-foreground text-balance">
              Comprehensive IT Services
            </h2>
            <p className="mt-2 text-lg text-muted-foreground">
              End-to-end technology solutions for growing businesses
            </p>
          </FadeIn>

          <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {servicesOffered.map((service, idx) => {
              const Icon = service.icon
              return (
                <FadeIn key={idx} delay={idx * 0.05}>
                  <div className="rounded-xl border border-border/50 bg-background/50 p-6 h-full hover:border-primary/50 hover:bg-primary/5 transition-all">
                    <Icon className="h-10 w-10 text-primary mb-4" />
                    <h3 className="text-lg font-bold text-foreground mb-2">
                      {service.title}
                    </h3>
                    <p className="text-muted-foreground">
                      {service.description}
                    </p>
                  </div>
                </FadeIn>
              )
            })}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-20 border-t border-border/30 bg-secondary/30">
        <div className="mx-auto max-w-7xl px-6">
          <FadeIn>
            <span className="text-sm font-medium uppercase tracking-[0.2em] text-primary">
              Why Choose Us
            </span>
            <h2 className="mt-4 text-3xl font-bold text-foreground text-balance">
              IT Services Built for Business Growth
            </h2>
          </FadeIn>

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {[
              'Experienced team of certified IT professionals',
              '24/7 monitoring and support included',
              'Proactive maintenance reduces downtime',
              'Scalable solutions grow with your business',
              'Security and compliance built-in',
              'Transparent reporting and communication',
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

      {/* CTA Section */}
      <section className="py-20 border-t border-border/30">
        <div className="mx-auto max-w-7xl px-6">
          <FadeIn className="rounded-xl border border-border/50 bg-gradient-to-r from-primary/10 to-primary/5 p-12 md:p-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground text-balance">
              Ready to Modernize Your IT Infrastructure?
            </h2>
            <p className="mt-4 text-lg text-muted-foreground max-w-2xl">
              Let's discuss how our IT services can optimize your technology stack and reduce costs.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3 text-base font-medium text-primary-foreground transition-all hover:bg-primary/90 hover:shadow-lg hover:shadow-primary/25"
              >
                Schedule a Consultation <ArrowRight className="h-5 w-5" />
              </Link>
              <Link
                href="/it-consulting/"
                className="inline-flex items-center gap-2 rounded-xl border border-primary/50 px-6 py-3 text-base font-medium text-foreground transition-all hover:bg-primary/10"
              >
                Explore IT Consulting
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Related Services */}
      <RelatedServices items={relatedServices} />

      {/* Areas We Serve */}
      <AreasWeServe />
    </main>
  )
}
