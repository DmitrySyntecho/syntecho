import type { Metadata } from 'next'
import { CheckCircle2, Zap, Cog, Smartphone, BarChart3, Shield } from 'lucide-react'
import Link from 'next/link'
import { HeroWithAnimation } from '@/components/hero-with-animation'
import { RelatedServices, type RelatedItem } from '@/components/related-services'
import { AreasWeServe } from '@/components/areas-we-serve'
import { FadeIn } from '@/components/fade-in'
import { ArrowRight } from 'lucide-react'

export const metadata: Metadata = {
  alternates: {
    canonical: '/automotive-software-development',
  },
  title: 'Automotive Software Development Company | Syntecho',
  description: 'Syntecho is a leading automotive software development company offering custom automotive software development for connected vehicles and automotive enterprises.',
  keywords: 'automotive software development, connected vehicles, fleet management, telematics, vehicle diagnostics',
  openGraph: {
    title: 'Automotive Software Development Company | Syntecho',
    description: 'Syntecho is a leading automotive software development company offering custom automotive software development for connected vehicles and automotive enterprises.',
    type: 'website',
  },
}

const servicesOffered = [
  {
    icon: Zap,
    title: 'Connected Vehicle Platforms',
    description: 'Syntecho is a leading automotive software development company offering custom automotive software development for connected vehicles and automotive enterprises.',
  },
  {
    icon: Smartphone,
    title: 'Fleet Management Software',
    description: 'Syntecho is a leading automotive software development company offering custom automotive software development for connected vehicles and automotive enterprises.',
  },
  {
    icon: Cog,
    title: 'Diagnostics & Telemetry',
    description: 'Syntecho is a leading automotive software development company offering custom automotive software development for connected vehicles and automotive enterprises.',
  },
  {
    icon: BarChart3,
    title: 'Analytics & Reporting',
    description: 'Syntecho is a leading automotive software development company offering custom automotive software development for connected vehicles and automotive enterprises.',
  },
  {
    icon: Shield,
    title: 'Security Solutions',
    description: 'Syntecho is a leading automotive software development company offering custom automotive software development for connected vehicles and automotive enterprises.',
  },
  {
    icon: CheckCircle2,
    title: 'Mobile Apps',
    description: 'Syntecho is a leading automotive software development company offering custom automotive software development for connected vehicles and automotive enterprises.',
  },
]

const relatedServices: RelatedItem[] = [
  {
    title: 'Mobile App Development',
    description: 'Syntecho is a leading automotive software development company offering custom automotive software development for connected vehicles and automotive enterprises.',
    href: '/mobile-app-development/',
  },
  {
    title: 'IoT Software Development',
    description: 'Syntecho is a leading automotive software development company offering custom automotive software development for connected vehicles and automotive enterprises.',
    href: '/iot-software-development/',
  },
  {
    title: 'Data Analytics',
    description: 'Syntecho is a leading automotive software development company offering custom automotive software development for connected vehicles and automotive enterprises.',
    href: '/data-analytics/',
  },
]

export default function AutomotiveSoftwarePage() {
  return (
    <main>
      <HeroWithAnimation
        title="Automotive Software Development Company for Connected Vehicles"
        description="Syntecho builds fleet management and connected vehicle platforms. From telematics to diagnostics, we deliver scalable automotive software solutions."
        bullets={['Dealer management systems and inventory tracking platforms', 'Fleet management with GPS tracking and maintenance scheduling', 'Connected car and telematics data integration', 'EV charging management and energy monitoring systems']}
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
              Automotive Development Expertise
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
              Why Choose Our Automotive Software Services
            </h2>
          </FadeIn>

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {[
              'Connected vehicle and telematics expertise',
              'Real-time fleet tracking and management',
              'Vehicle diagnostics and health monitoring',
              'Scalable and reliable infrastructure',
              'Cybersecurity and data protection',
              'Regulatory compliance',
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
              Ready to Build Your Automotive Solution?
            </h2>
            <p className="mt-4 text-lg text-muted-foreground max-w-2xl">
              Let's develop a connected vehicle or fleet management platform that transforms operations.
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
