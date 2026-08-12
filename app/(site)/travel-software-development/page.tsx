import type { Metadata } from 'next'
import { CheckCircle2, MapPin, Calendar, Users, BarChart3, BookOpen } from 'lucide-react'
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
  title: 'Travel Software Development Company in USA | Syntecho',
  description: 'Syntecho specializes in custom travel software in the USA, helping hospitality businesses build scalable booking platforms and seamless digital experiences.',
  keywords: 'travel software development, booking system, travel reservation, tourism software, hospitality platform',
  openGraph: {
    title: 'Travel Software Development Company in USA | Syntecho',
    description: 'Syntecho specializes in custom travel software in the USA, helping hospitality businesses build scalable booking platforms and seamless digital experiences.',
    type: 'website',
  },
}

const servicesOffered = [
  {
    icon: Calendar,
    title: 'Booking Systems',
    description: 'We build real-time booking engines with live availability, dynamic pricing, and instant confirmation across flights, hotels, and tours.',
  },
  {
    icon: MapPin,
    title: 'Destination Management',
    description: 'We create destination management platforms that let operators curate packages, manage inventory, and distribute offers across multiple channels.',
  },
  {
    icon: BookOpen,
    title: 'Payment Processing',
    description: 'We integrate secure multi-currency payment gateways, split payments, and refund workflows tailored to the complexity of travel transactions.',
  },
  {
    icon: Users,
    title: 'Customer Portals',
    description: 'We develop self-service traveler portals where customers can manage bookings, view itineraries, and communicate with support in one place.',
  },
  {
    icon: BarChart3,
    title: 'Analytics & Reporting',
    description: 'We deliver revenue dashboards and occupancy reports that give travel businesses clear visibility into performance and demand trends.',
  },
  {
    icon: CheckCircle2,
    title: 'Integration',
    description: 'We connect your platform with GDS providers such as Amadeus, Sabre, and Travelport, as well as OTAs, payment processors, and CRMs.',
  },
]

const relatedServices: RelatedItem[] = [
  {
    title: 'Web Development',
    description: 'We build fast, scalable web applications and portals with modern frameworks, tailored to your brand and conversion goals.',
    href: '/web-development/',
  },
  {
    title: 'Mobile App Development',
    description: 'We create native and cross-platform mobile apps that let travelers book, manage trips, and stay connected while on the go.',
    href: '/mobile-app-development/',
  },
  {
    title: 'Data Analytics',
    description: 'We build analytics pipelines and dashboards that surface demand patterns, booking trends, and revenue insights for travel businesses.',
    href: '/data-analytics/',
  },
]

const areasWeServeLocations = [
  { name: 'Chicago', href: '/travel-software-development/chicago' },
  { name: 'Cleveland', href: '/travel-software-development/cleveland' },
  { name: 'Dallas', href: '/travel-software-development/dallas' },
  { name: 'Houston', href: '/travel-software-development/houston' },
  { name: 'New York', href: '/travel-software-development/new-york' },
  { name: 'Nashville', href: '/travel-software-development/nashville' },
  { name: 'Orlando', href: '/travel-software-development/orlando' },
  { name: 'Raleigh', href: '/travel-software-development/raleigh' },
  { name: 'Tampa', href: '/travel-software-development/tampa' },
  { name: 'West Palm Beach', href: '/travel-software-development/west-palm-beach' },
]

export default function TravelSoftwarePage() {
  return (
    <main>
      <HeroWithAnimation
        title="Travel Software Development Company in United States"
        description="Syntecho builds travel software platforms for tourism and hospitality. From booking systems to destination management, we deliver travel solutions that drive revenue."
        bullets={['Booking engines with real-time availability and pricing', 'GDS integration with Amadeus, Sabre, and Travelport', 'Itinerary management, notifications, and traveler portals', 'Loyalty programs and dynamic pricing automation']}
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
      <AreasWeServe
        locations={areasWeServeLocations}
        subtitle="Explore our travel software development coverage across key U.S. markets"
      />
    </main>
  )
}
