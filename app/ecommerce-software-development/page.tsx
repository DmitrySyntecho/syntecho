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
  title: 'Ecommerce Software Development Company | Custom Retail | Syntecho',
  description: 'Syntecho is a leading ecommerce software development company offering custom retail software development and retail software development company services.',
  keywords: 'ecommerce software development, online store, shopping cart, payment processing, inventory management',
  openGraph: {
    title: 'Ecommerce Software Development | Online Store Solutions | Syntecho',
    description: 'Enterprise ecommerce solutions for online retail growth.',
    type: 'website',
  },
}

const servicesOffered = [
  {
    icon: ShoppingCart,
    title: 'Custom Store Development',
    description: 'Build branded online shopping platforms.',
  },
  {
    icon: CreditCard,
    title: 'Payment Integration',
    description: 'Stripe, PayPal, and alternative payment solutions.',
  },
  {
    icon: Warehouse,
    title: 'Inventory Management',
    description: 'Real-time stock tracking and fulfillment.',
  },
  {
    icon: Users,
    title: 'Customer Experience',
    description: 'User accounts, personalization, and loyalty programs.',
  },
  {
    icon: TrendingUp,
    title: 'Sales Analytics',
    description: 'Revenue reporting and customer insights.',
  },
  {
    icon: CheckCircle2,
    title: 'Multi-channel Selling',
    description: 'Integrate with marketplaces and social commerce.',
  },
]

const relatedServices: RelatedItem[] = [
  {
    title: 'Web Development',
    description: 'Custom storefront design and functionality.',
    href: '/web-development/',
  },
  {
    title: 'Data Analytics',
    description: 'Customer behavior and sales analytics.',
    href: '/data-analytics/',
  },
  {
    title: 'API Integration',
    description: 'Connect payment and shipping systems.',
    href: '/custom-software-development/',
  },
]

export default function EcommerceSoftwarePage() {
  return (
    <main>
      <HeroWithAnimation
        title="Ecommerce Software Development Company for Retail & Online Growth"
        description="Syntecho builds powerful online stores with secure payments, inventory management, and sales analytics. Scale your retail business with a custom ecommerce platform."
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
      <AreasWeServe />
    </main>
  )
}
