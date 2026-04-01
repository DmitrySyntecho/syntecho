import type { Metadata } from 'next'
import { CheckCircle2, Building2, MapPin, Users, TrendingUp, BarChart3 } from 'lucide-react'
import Link from 'next/link'
import { HeroWithAnimation } from '@/components/hero-with-animation'
import { RelatedServices, type RelatedItem } from '@/components/related-services'
import { AreasWeServe } from '@/components/areas-we-serve'
import { FadeIn } from '@/components/fade-in'
import { ArrowRight } from 'lucide-react'

export const metadata: Metadata = {
  alternates: {
    canonical: '/real-estate-software-development',
  },
  title: 'Real Estate Software Development Company | Syntecho',
  description: 'Syntecho is a leading real estate software development company offering custom real estate software development services, property management systems, and real estate platform development.',
  keywords: 'real estate software development, real estate software, property management software, real estate CRM, rental platform, real estate marketplace',
  openGraph: {
    title: 'Real Estate Software Development Company | Syntecho',
    description: 'Real estate software for property management, tenant relations, and marketplace success.',
    type: 'website',
  },
}

const servicesOffered = [
  {
    icon: Building2,
    title: 'Property Management Systems',
    description: 'Complete platforms for managing properties, tenants, and maintenance.',
  },
  {
    icon: Users,
    title: 'Real Estate CRM',
    description: 'Lead management, client relations, and deal tracking systems.',
  },
  {
    icon: MapPin,
    title: 'Property Marketplace',
    description: 'Listing platforms, search, and transaction management.',
  },
  {
    icon: BarChart3,
    title: 'Rental Management',
    description: 'Tenant applications, lease management, and rent collection.',
  },
  {
    icon: TrendingUp,
    title: 'Real Estate Analytics',
    description: 'Market insights, valuation models, and investment analysis.',
  },
  {
    icon: CheckCircle2,
    title: 'Virtual Tours & 3D',
    description: 'Interactive property visualization and virtual staging.',
  },
]

const relatedServices: RelatedItem[] = [
  {
    title: 'Custom Software Development',
    description: 'Build specialized real estate applications.',
    href: '/custom-software-development/',
  },
  {
    title: 'Mobile App Development',
    description: 'Mobile apps for agents and renters.',
    href: '/mobile-development/',
  },
  {
    title: 'Web Development',
    description: 'Real estate websites and portals.',
    href: '/web-development/',
  },
]

export default function RealEstateSoftwareDevPage() {
  return (
    <main>
      <HeroWithAnimation
        title="Real Estate Software Development for Property Success"
        description="Syntecho builds real estate software that streamlines operations and improves customer experience. From property management to marketplaces, we deliver solutions that scale your business."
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
              Real Estate Software Expertise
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
              Why Choose Syntecho for Real Estate Software
            </h2>
          </FadeIn>

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {[
              'Real estate industry expertise',
              'MLS and data integration capabilities',
              'Mobile and web expertise',
              'Virtual tour and 3D visualization',
              'Lead management and CRM features',
              'Compliance with real estate regulations',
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
              Ready to Transform Real Estate Operations?
            </h2>
            <p className="mt-4 text-lg text-muted-foreground max-w-2xl">
              Let's build real estate software that improves efficiency and customer satisfaction.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3 text-base font-medium text-primary-foreground transition-all hover:bg-primary/90 hover:shadow-lg hover:shadow-primary/25"
              >
                Start Your Real Estate Platform <ArrowRight className="h-5 w-5" />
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
