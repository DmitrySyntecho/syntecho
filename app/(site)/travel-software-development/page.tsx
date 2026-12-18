import type { Metadata } from 'next'
import { CheckCircle2, MapPin, Calendar, Users, BarChart3, BookOpen } from 'lucide-react'
import { HeroWithAnimation } from '@/components/hero-with-animation'
import { RelatedServices, type RelatedItem } from '@/components/related-services'
import { AreasWeServe } from '@/components/areas-we-serve'
import { Section, FeatureGrid, Split, CheckList, CtaBand, CtaLink } from '@/components/redesign/kit/blocks'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/travel-software-development',
  },
  title: 'Travel Software Development Company in USA | Syntecho',
  description: 'Syntecho specializes in custom travel software in the USA, helping hospitality businesses build scalable booking platforms and seamless digital experiences.',
  keywords: 'travel software development, booking system, travel reservation, tourism software, hospitality platform',
  openGraph: {
    images: ogImage('Travel Software Development Company in USA | Syntecho', '/travel-software-development'),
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

      <Section id="services" tone="white" kicker="Services" title="Travel Software Development">
        <FeatureGrid items={servicesOffered.map((sv) => ({ title: sv.title, description: sv.description }))} />
      </Section>

      <Split tone="paper" title="Why Choose Our Travel Software Services" scene="travel">
        <CheckList
          cols={1}
          items={[
            'Real-time booking and availability',
            'Multi-property and multi-language support',
            'Channel management integration',
            'Flexible pricing and dynamic rates',
            'Mobile-optimized design',
            'Guest communication tools',
          ]}
        />
      </Split>

      <CtaBand
        title="Ready to Build Your Travel Platform?"
        text="Let's develop a booking and reservation system that maximizes occupancy and revenue."
        action={<CtaLink href="/contact">Start Your Platform</CtaLink>}
      />

      <RelatedServices items={relatedServices} />
      <AreasWeServe
        locations={areasWeServeLocations}
        subtitle="Explore our travel software development coverage across key U.S. markets"
      />
    </main>
  )
}
