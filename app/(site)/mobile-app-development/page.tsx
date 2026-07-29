import type { Metadata } from 'next'
import { CheckCircle2, Smartphone, Watch, Zap, BarChart3, Users } from 'lucide-react'
import Link from 'next/link'
import { HeroWithAnimation } from '@/components/hero-with-animation'
import { RelatedServices, type RelatedItem } from '@/components/related-services'
import { AreasWeServe } from '@/components/areas-we-serve'
import { FadeIn } from '@/components/fade-in'
import { ArrowRight } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Mobile App Development Company in USA| Syntecho',
  description: 'Partner with a leading mobile app development company in USA. We specialize in creating exceptional iOS and Android experiences that drive results.',
  keywords: 'mobile app development, mobile app development company, mobile app development agency, mobile software development, iOS Android development, app developers',
  alternates: {
    canonical: '/mobile-app-development',
  },
  openGraph: {
    title: 'Mobile App Development Company in USA| Syntecho',
    description: 'Partner with a leading mobile app development company in USA. We specialize in creating exceptional iOS and Android experiences that drive results.',
    type: 'website',
    url: 'https://www.syntecho.com/mobile-app-development',
  },
}

const servicesOffered = [
  {
    icon: Smartphone,
    title: 'Native iOS Development',
    description: 'Swift-based iPhone and iPad apps built to Apple platform standards, with full access to native APIs, smooth animations, and seamless App Store submission.',
  },
  {
    icon: Smartphone,
    title: 'Native Android Development',
    description: 'Kotlin-powered Android applications optimized across device sizes and OS versions, with deep integration into Google services and the Play Store ecosystem.',
  },
  {
    icon: Watch,
    title: 'Cross-Platform Apps',
    description: 'React Native and Flutter development that shares a single codebase across iOS and Android, cutting delivery time while maintaining near-native performance.',
  },
  {
    icon: Zap,
    title: 'App Performance Optimization',
    description: 'Profiling and refactoring existing mobile apps to reduce load times, eliminate crashes, lower battery usage, and improve overall responsiveness.',
  },
  {
    icon: BarChart3,
    title: 'Analytics & Monetization',
    description: 'Integration of in-app purchases, subscription billing, ad networks, and event tracking so you can measure engagement and grow revenue from day one.',
  },
  {
    icon: Users,
    title: 'User Experience Design',
    description: 'Mobile-first UX research, wireframing, and interface design that prioritizes intuitive navigation, accessibility, and high user retention.',
  },
]

const relatedServices: RelatedItem[] = [
  {
    title: 'Web Development',
    description: 'Responsive web applications and marketing sites built with modern frameworks, designed to complement and extend your mobile product.',
    href: '/web-development/',
  },
  {
    title: 'API Development',
    description: 'RESTful and GraphQL APIs that power your mobile app with secure data access, third-party integrations, and reliable backend logic.',
    href: '/it-services/',
  },
  {
    title: 'Custom Software Development',
    description: 'Bespoke software solutions — from admin dashboards to internal tools — that tie together your mobile app with the rest of your business systems.',
    href: '/',
  },
]

const areasWeServeLocations = [
  { name: 'West Palm Beach', href: '/mobile-app-development/west-palm-beach' },
  { name: 'Orlando', href: '/mobile-app-development/orlando' },
  { name: 'Tampa', href: '/mobile-app-development/tampa' },
  { name: 'Raleigh', href: '/mobile-app-development/raleigh' },
  { name: 'Nashville', href: '/mobile-app-development/nashville' },
  { name: 'New York', href: '/mobile-app-development/new-york' },
  { name: 'Chicago', href: '/mobile-app-development/chicago' },
  { name: 'Houston', href: '/mobile-app-development/houston' },
  { name: 'Dallas', href: '/mobile-app-development/dallas' },
  { name: 'Cleveland', href: '/mobile-app-development/cleveland' },
]

export default function MobileAppDevelopmentPage() {
  return (
    <main>
      <HeroWithAnimation
        title="Mobile App Development Company for iOS & Android Experiences in United States"
        description="Syntecho builds native and cross-platform mobile applications that engage users and drive business results. From concept to App Store, we handle everything."
        bullets={[
          'Native iOS and Android apps with exceptional performance',
          'Cross-platform development with React Native and Flutter',
          'UX-first design that drives user engagement and retention',
          'API integrations, push notifications, and offline support',
        ]}
        primaryCTA={{ text: 'Get a Quote', href: '/contact' }}
        secondaryCTA={{ text: 'See Our Work', href: '/work' }}
        animationType="mobile"
      />

      <section id="services" className="py-20 border-t border-border/30">
        <div className="mx-auto max-w-7xl px-6">
          <FadeIn>
            <span className="text-sm font-medium uppercase tracking-[0.2em] text-primary">
              Services
            </span>
            <h2 className="mt-4 text-3xl font-bold text-foreground text-balance">
              Mobile Development Expertise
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
              Why Choose Our Mobile Development
            </h2>
          </FadeIn>

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {[
              'Experienced iOS and Android developers',
              'Cross-platform efficiency',
              'App Store and Google Play expertise',
              'Quality assurance and testing',
              'Post-launch support and updates',
              'User-focused design and optimization',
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
              Ready to Launch Your Mobile App?
            </h2>
            <p className="mt-4 text-lg text-muted-foreground max-w-2xl">
              Let's bring your mobile vision to life with professional development and design.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3 text-base font-medium text-primary-foreground transition-all hover:bg-primary/90 hover:shadow-lg hover:shadow-primary/25"
              >
                Start Your Project <ArrowRight className="h-5 w-5" />
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>

      <RelatedServices items={relatedServices} />
      <AreasWeServe locations={areasWeServeLocations} />
    </main>
  )
}
