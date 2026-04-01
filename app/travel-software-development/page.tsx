import type { Metadata } from 'next'
import { CheckCircle2, MapPin, Calendar, Users, BarChart3, Booking } from 'lucide-react'
import Link from 'next/link'
import { HeroWithAnimation } from '@/components/hero-with-animation'
import { RelatedServices, type RelatedItem } from '@/components/related-services'
import { AreasWeServe } from '@/components/areas-we-serve'
import { FadeIn } from '@/components/fade-in'
import { ArrowRight } from 'lucide-react'

export const metadata: Metadata = {
  alternates: {
    canonical: '/travel-software-development',
  },
  title: 'Travel Software Development | Booking & Reservation Systems | Syntecho',
  description: 'Travel software development for tourism and hospitality. Build booking systems, reservation platforms, and travel management software.',
  keywords: 'travel software development, booking system, travel reservation, tourism software, hospitality platform',
  openGraph: {
    title: 'Travel Software Development | Booking & Reservation Systems | Syntecho',
    description: 'Enterprise travel software for booking and reservation management.',
    type: 'website',
  },
}

const servicesOffered = [
  {
    icon: Calendar,
    title: 'Booking Systems',
    description: 'Build reservations and booking platforms.',
  },
  {
    icon: MapPin,
    title: 'Destination Management',
    description: 'Manage tours, attractions, and experiences.',
  },
  {
    icon: Booking,
    title: 'Payment Processing',
    description: 'Secure multi-currency payments.',
  },
  {
    icon: Users,
    title: 'Customer Portals',
    description: 'Guest dashboards and itineraries.',
  },
  {
    icon: BarChart3,
    title: 'Analytics & Reporting',
    description: 'Occupancy and revenue analytics.',
  },
  {
    icon: CheckCircle2,
    title: 'Integration',
    description: 'Connect with OTAs and suppliers.',
  },
]

const relatedServices: RelatedItem[] = [
  {
    title: 'Web Development',
    description: 'Build attractive booking portals.',
    href: '/web-development/',
  },
  {
    title: 'Mobile App Development',
    description: 'Travel apps for iOS and Android.',
    href: '/mobile-app-development/',
  },
  {
    title: 'Data Analytics',
    description: 'Travel behavior and booking analytics.',
    href: '/data-analytics/',
  },
]

export default function TravelSoftwarePage() {
  return (
    <main>
      <HeroWithAnimation
        title="Travel Software Development for Booking & Reservations"
        description="Syntecho builds travel software platforms for tourism and hospitality. From booking systems to destination management, we deliver travel solutions that drive revenue."
        primaryCTA={{ text: 'Get a Quote', href: '/contact' }}
        secondaryCTA={{ text: 'Learn More', href: '#services' }}
        animationType="web"
      />

      <section id="services" className="py-20 border-t border-border/30">
        <div className="mx-auto max-w-7xl px-6">
          <FadeIn>
            <span className="text-sm font-medium uppercase tracking-[0.2em] text-primary">
              Services
            </span>
            <h2 className="mt-4 text-3xl font-bold text-foreground text-balance">
              Travel Software Development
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
              Why Choose Our Travel Software Services
            </h2>
          </FadeIn>

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {[
              'Real-time booking and availability',
              'Multi-property and multi-language support',
              'Channel management integration',
              'Flexible pricing and dynamic rates',
              'Mobile-optimized design',
              'Guest communication tools',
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
              Ready to Build Your Travel Platform?
            </h2>
            <p className="mt-4 text-lg text-muted-foreground max-w-2xl">
              Let's develop a booking and reservation system that maximizes occupancy and revenue.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3 text-base font-medium text-primary-foreground transition-all hover:bg-primary/90 hover:shadow-lg hover:shadow-primary/25"
              >
                Start Your Platform <ArrowRight className="h-5 w-5" />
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
