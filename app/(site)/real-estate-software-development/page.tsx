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
  title: 'Real Estate Software Development Company in USA | Syntecho',
  description: "Transform your real estate business with Syntecho's custom software in the USA, built to streamline listings, client management, and transaction workflows.",
  keywords: 'real estate software development, real estate software, property management software, real estate CRM, rental platform, real estate marketplace',
  openGraph: {
    title: 'Real Estate Software Development Company in USA | Syntecho',
    description: "Transform your real estate business with Syntecho's custom software in the USA, built to streamline listings, client management, and transaction workflows.",
    type: 'website',
  },
}

const areasWeServeLocations = [
  { name: 'Chicago', href: '/real-estate-software-development/chicago' },
  { name: 'Cleveland', href: '/real-estate-software-development/cleveland' },
  { name: 'Dallas', href: '/real-estate-software-development/dallas' },
  { name: 'Houston', href: '/real-estate-software-development/houston' },
  { name: 'New York', href: '/real-estate-software-development/new-york' },
  { name: 'Nashville', href: '/real-estate-software-development/nashville' },
  { name: 'Orlando', href: '/real-estate-software-development/orlando' },
  { name: 'Raleigh', href: '/real-estate-software-development/raleigh' },
  { name: 'Tampa', href: '/real-estate-software-development/tampa' },
  { name: 'West Palm Beach', href: '/real-estate-software-development/west-palm-beach' },
]

const servicesOffered = [
  {
    icon: Building2,
    title: 'Property Management Systems',
    description: 'Centralize lease administration, maintenance requests, owner statements, and tenant communications in a single platform built for property managers.',
  },
  {
    icon: Users,
    title: 'Real Estate CRM',
    description: 'Track leads, automate follow-ups, manage pipelines, and attribute deals across agents and teams with a CRM designed for real estate workflows.',
  },
  {
    icon: MapPin,
    title: 'Property Marketplace',
    description: 'Launch listing portals with MLS and IDX data feeds, advanced property search filters, map views, and lead capture forms for buyers and renters.',
  },
  {
    icon: BarChart3,
    title: 'Rental Management',
    description: 'Automate rent collection, lease renewals, vacancy tracking, and maintenance workflows through a self-service portal for landlords and tenants.',
  },
  {
    icon: TrendingUp,
    title: 'Real Estate Analytics',
    description: 'Gain visibility into portfolio performance, market comparables, occupancy trends, and agent productivity through real-time reporting dashboards.',
  },
  {
    icon: CheckCircle2,
    title: 'Virtual Tours & 3D',
    description: 'Integrate immersive 3D walkthroughs, interactive floor plans, and virtual staging tools that let buyers and renters explore properties remotely.',
  },
]

const relatedServices: RelatedItem[] = [
  {
    title: 'Custom Software Development',
    description: 'Tailored real estate platforms built around your brokerage, property management, or investment workflows from the ground up.',
    href: '/',
  },
  {
    title: 'Mobile App Development',
    description: 'iOS and Android apps for agents, landlords, and buyers — featuring listing search, notifications, and document signing on the go.',
    href: '/mobile-app-development/',
  },
  {
    title: 'Web Development',
    description: 'High-performance property websites and portals with MLS/IDX feeds, SEO-optimized listing pages, and lead capture workflows.',
    href: '/web-development/',
  },
]

export default function RealEstateSoftwareDevPage() {
  return (
    <main>
      <HeroWithAnimation
        title="Real Estate Software Development Company in United States"
        description="Syntecho builds real estate software that streamlines operations and improves customer experience. From property management to marketplaces, we deliver solutions that scale your business."
        bullets={['Property listing management with MLS and IDX integration', 'CRM tools for lead tracking and agent productivity', 'Transaction management, e-signature, and document workflows', 'Rental management portals for landlords and tenants']}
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
      <AreasWeServe
        locations={areasWeServeLocations}
        subtitle="Explore our real estate software development coverage across key U.S. markets"
      />
    </main>
  )
}
