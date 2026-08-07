import type { Metadata } from 'next'
import { CheckCircle2, ShoppingCart, Warehouse, CreditCard, TrendingUp, Users } from 'lucide-react'
import Link from 'next/link'
import { HeroWithAnimation } from '@/components/hero-with-animation'
import { RelatedServices, type RelatedItem } from '@/components/related-services'
import { AreasWeServe } from '@/components/areas-we-serve'
import { FadeIn } from '@/components/fade-in'
import { ArrowRight } from 'lucide-react'

export const metadata: Metadata = {
  alternates: {
    canonical: '/ecommerce-software-development',
  },
  title: 'Ecommerce Software Development Services in USA | Syntecho',
  description: 'Syntecho specializes in ecommerce software in the USA, delivering scalable solutions to help businesses drive conversions and grow digital revenue.',
  keywords: 'ecommerce software development, online store, shopping cart, payment processing, inventory management',
  openGraph: {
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

      <section id="services" className="py-20 border-t border-border/30">
        <div className="mx-auto max-w-7xl px-6">
          <FadeIn>
            <span className="text-sm font-medium uppercase tracking-[0.2em] text-primary">
              Services
            </span>
            <h2 className="mt-4 text-3xl font-bold text-foreground text-balance">
              Ecommerce Development Expertise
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
              Why Choose Our Ecommerce Development Services
            </h2>
          </FadeIn>

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {[
              'Conversion-optimized checkout flows',
              'Secure payment processing',
              'Mobile-first responsive design',
              'High-performance platforms',
              'SEO-friendly architecture',
              'Scalable for growth',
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
              Ready to Launch Your Ecommerce Platform?
            </h2>
            <p className="mt-4 text-lg text-muted-foreground max-w-2xl">
              Let's build a high-converting online store that drives sales and grows with your business.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3 text-base font-medium text-primary-foreground transition-all hover:bg-primary/90 hover:shadow-lg hover:shadow-primary/25"
              >
                Start Your Store <ArrowRight className="h-5 w-5" />
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>

      <RelatedServices items={relatedServices} />
      <AreasWeServe
        locations={areasWeServeLocations}
        subtitle="Explore our ecommerce software development coverage across key U.S. markets"
      />
    </main>
  )
}
