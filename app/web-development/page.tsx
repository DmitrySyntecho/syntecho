import type { Metadata } from 'next'
import { CheckCircle2, Code, Smartphone, Palette, Zap, BarChart3 } from 'lucide-react'
import Link from 'next/link'
import { HeroWithAnimation } from '@/components/hero-with-animation'
import { RelatedServices, type RelatedItem } from '@/components/related-services'
import { AreasWeServe } from '@/components/areas-we-serve'
import { FadeIn } from '@/components/fade-in'
import { ArrowRight } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Web Development Company | Web Design & Development | Syntecho',
  description: 'Syntecho is a top-rated web development company delivering expert web design and development services and website development solutions. Build your digital presence today.',
  keywords: 'web development, web development company, web design, web design and development, website development, web development services',
  alternates: {
    canonical: '/web-development',
  },
  openGraph: {
    title: 'Web Development Company | Web Design & Development | Syntecho',
    description: 'Syntecho is a top-rated web development company delivering expert web design and development services and website development solutions. Build your digital presence today.',
    type: 'website',
    url: 'https://syntecho.com/web-development',
  },
}

const servicesOffered = [
  {
    icon: Code,
    title: 'Custom Web Applications',
    description: 'Full-stack web apps built with modern frameworks and technologies.',
  },
  {
    icon: Palette,
    title: 'Responsive Web Design',
    description: 'Beautiful, mobile-first designs that work perfectly on all devices.',
  },
  {
    icon: Zap,
    title: 'Progressive Web Apps',
    description: 'App-like web experiences with offline capabilities and fast performance.',
  },
  {
    icon: BarChart3,
    title: 'E-Commerce Platforms',
    description: 'Complete online stores with payments, inventory, and fulfillment integration.',
  },
  {
    icon: Smartphone,
    title: 'API Development',
    description: 'RESTful and GraphQL APIs powering your web and mobile applications.',
  },
  {
    icon: CheckCircle2,
    title: 'Web Performance',
    description: 'Lightning-fast load times through optimization and best practices.',
  },
]

const relatedServices: RelatedItem[] = [
  {
    title: 'Custom Software Development',
    description: 'Full-stack business applications beyond web.',
    href: '/custom-software-development/',
  },
  {
    title: 'Mobile App Development',
    description: 'Native and cross-platform mobile applications.',
    href: '/mobile-app-development/',
  },
  {
    title: 'API Integration Services',
    description: 'Connect your applications with third-party systems.',
    href: '/it-services/',
  },
]

export default function WebDevelopmentPage() {
  return (
    <main>
      <HeroWithAnimation
        title="Web Development Company for Scalable Digital Products"
        description="Syntecho builds custom web applications that scale with your business. From responsive websites to complex web platforms, we deliver solutions that work."
        primaryCTA={{ text: 'Get a Quote', href: '/contact' }}
        secondaryCTA={{ text: 'View Portfolio', href: '/work' }}
        animationType="web"
      />

      <section id="services" className="py-20 border-t border-border/30">
        <div className="mx-auto max-w-7xl px-6">
          <FadeIn>
            <span className="text-sm font-medium uppercase tracking-[0.2em] text-primary">
              Services
            </span>
            <h2 className="mt-4 text-3xl font-bold text-foreground text-balance">
              Web Development Expertise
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
              Why Choose Our Web Development Services
            </h2>
          </FadeIn>

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {[
              'Modern technology stack and best practices',
              'Responsive design for all devices',
              'SEO-optimized for search visibility',
              'High performance and scalability',
              'Security and data protection',
              'Ongoing support and maintenance',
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
              Ready to Build Your Web Application?
            </h2>
            <p className="mt-4 text-lg text-muted-foreground max-w-2xl">
              Let's discuss how our web development services can bring your digital vision to life.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3 text-base font-medium text-primary-foreground transition-all hover:bg-primary/90 hover:shadow-lg hover:shadow-primary/25"
              >
                Get Started <ArrowRight className="h-5 w-5" />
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
