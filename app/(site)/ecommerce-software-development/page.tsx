import type { Metadata } from 'next'
import { CheckCircle2, ShoppingCart, Warehouse, CreditCard, TrendingUp, Users } from 'lucide-react'
import { HeroWithAnimation } from '@/components/hero-with-animation'
import { RelatedServices, type RelatedItem } from '@/components/related-services'
import { AreasWeServe } from '@/components/areas-we-serve'
import { Section, FeatureGrid, Split, CheckList, CtaBand, CtaLink } from '@/components/redesign/kit/blocks'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/ecommerce-software-development',
  },
  title: 'Ecommerce Software Development Services in USA | Syntecho',
  description: 'Syntecho specializes in ecommerce software in the USA, delivering scalable solutions to help businesses drive conversions and grow digital revenue.',
  keywords: 'ecommerce software development, online store, shopping cart, payment processing, inventory management',
  openGraph: {
    images: ogImage('Ecommerce Software Development Services in USA | Syntecho', '/ecommerce-software-development'),
    title: 'Ecommerce Software Development Services in USA | Syntecho',
    description: 'Syntecho specializes in ecommerce software in the USA, delivering scalable solutions to help businesses drive conversions and grow digital revenue.',
    type: 'website',
  },
}

const servicesOffered = [
  {
    icon: ShoppingCart,
    title: 'Custom Store Development',
    description: 'Launch a fully branded storefront with conversion-optimized product pages, fast checkout flows, and a seamless browsing experience on any device.',
  },
  {
    icon: CreditCard,
    title: 'Payment Integration',
    description: 'Accept payments worldwide with integrations for Stripe, PayPal, and regional gateways, backed by PCI-compliant, fraud-resistant checkout infrastructure.',
  },
  {
    icon: Warehouse,
    title: 'Inventory Management',
    description: 'Automate stock tracking, low-inventory alerts, and multi-warehouse fulfillment so your operations stay accurate and orders ship on time.',
  },
  {
    icon: Users,
    title: 'Customer Experience',
    description: 'Personalize shopping journeys with smart recommendations, account portals, loyalty programs, and streamlined returns that keep buyers coming back.',
  },
  {
    icon: TrendingUp,
    title: 'Sales Analytics',
    description: 'Gain real-time visibility into revenue, conversion rates, cart abandonment, and customer lifetime value through intuitive dashboards and reports.',
  },
  {
    icon: CheckCircle2,
    title: 'Multi-channel Selling',
    description: 'Sell seamlessly across your website, mobile app, and third-party marketplaces with centralized catalog management and synchronized inventory.',
  },
]

const relatedServices: RelatedItem[] = [
  {
    title: 'Web Development',
    description: 'Build high-performance web applications and storefronts that are optimized for speed, SEO, and user engagement across devices.',
    href: '/web-development/',
  },
  {
    title: 'Data Analytics',
    description: 'Turn raw commerce data into actionable insights with dashboards and reporting that drive smarter merchandising and marketing decisions.',
    href: '/data-analytics/',
  },
  {
    title: 'API Integration',
    description: 'Connect your store with shipping providers, ERP systems, and third-party tools through robust, maintainable API integrations.',
    href: '/',
  },
]

const areasWeServeLocations = [
  { name: 'Chicago', href: '/ecommerce-software-development/chicago' },
  { name: 'Cleveland', href: '/ecommerce-software-development/cleveland' },
  { name: 'Dallas', href: '/ecommerce-software-development/dallas' },
  { name: 'Houston', href: '/ecommerce-software-development/houston' },
  { name: 'New York', href: '/ecommerce-software-development/new-york' },
  { name: 'Nashville', href: '/ecommerce-software-development/nashville' },
  { name: 'Orlando', href: '/ecommerce-software-development/orlando' },
  { name: 'Raleigh', href: '/ecommerce-software-development/raleigh' },
  { name: 'Tampa', href: '/ecommerce-software-development/tampa' },
  { name: 'West Palm Beach', href: '/ecommerce-software-development/west-palm-beach' },
]

export default function EcommerceSoftwarePage() {
  return (
    <main>
      <HeroWithAnimation
        title="Ecommerce Software Development Company for Retail & Online Growth in United States"
        description="Syntecho builds powerful online stores with secure payments, inventory management, and sales analytics. Scale your retail business with a custom ecommerce platform."
        bullets={[
          'Custom storefronts with fast checkout and high conversion rates',
          'Secure payment processing with Stripe, PayPal, and more',
          'Real-time inventory, order management, and fulfillment automation',
          'Multi-channel selling across web, mobile, and marketplaces',
        ]}
        primaryCTA={{ text: 'Get a Quote', href: '/contact' }}
        secondaryCTA={{ text: 'Learn More', href: '#services' }}
        animationType="web"
      />

      <Section id="services" tone="white" kicker="Services" title="Ecommerce Development Expertise">
        <FeatureGrid items={servicesOffered.map((sv) => ({ title: sv.title, description: sv.description }))} />
      </Section>

      <Split tone="paper" title="Why Choose Our Ecommerce Development Services" scene="ecommerce">
        <CheckList
          cols={1}
          items={[
            "Conversion-optimized checkout flows",
            "Secure payment processing",
            "Mobile-first responsive design",
            "High-performance platforms",
            "SEO-friendly architecture",
            "Scalable for growth",
          ]}
        />
      </Split>

      <CtaBand
        title="Ready to Launch Your Ecommerce Platform?"
        text="Let's build a high-converting online store that drives sales and grows with your business."
        action={<CtaLink href="/contact">Start Your Store</CtaLink>}
      />

      <RelatedServices items={relatedServices} />
      <AreasWeServe
        locations={areasWeServeLocations}
        subtitle="Explore our ecommerce software development coverage across key U.S. markets"
      />
    </main>
  )
}
