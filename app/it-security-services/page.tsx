import type { Metadata } from 'next'
import { CheckCircle2, Shield, AlertTriangle, Lock, Users, BarChart3 } from 'lucide-react'
import Link from 'next/link'
import { HeroWithAnimation } from '@/components/hero-with-animation'
import { RelatedServices, type RelatedItem } from '@/components/related-services'
import { AreasWeServe } from '@/components/areas-we-serve'
import { FadeIn } from '@/components/fade-in'
import { ArrowRight } from 'lucide-react'

export const metadata: Metadata = {
  alternates: {
    canonical: '/it-security-services',
  },
  title: 'IT Security Services Company | Syntecho',
  description: 'Syntecho provides enterprise IT security services including penetration testing, compliance audits, and cybersecurity consulting.',
  keywords: 'IT security services, cybersecurity, security consulting, penetration testing, security audit',
  openGraph: {
    title: 'IT Security Services Company | Syntecho',
    description: 'Syntecho provides enterprise IT security services including penetration testing, compliance audits, and cybersecurity consulting.',
    type: 'website',
  },
}

const servicesOffered = [
  {
    icon: Shield,
    title: 'Security Architecture',
    description: 'Design secure system architecture.',
  },
  {
    icon: AlertTriangle,
    title: 'Threat Assessment',
    description: 'Identify vulnerabilities and risks.',
  },
  {
    icon: Lock,
    title: 'Penetration Testing',
    description: 'Security testing and simulations.',
  },
  {
    icon: Users,
    title: 'Access Management',
    description: 'Identity and access control systems.',
  },
  {
    icon: BarChart3,
    title: 'Monitoring & Response',
    description: 'Real-time threat monitoring.',
  },
  {
    icon: CheckCircle2,
    title: 'Compliance',
    description: 'Security compliance and audits.',
  },
]

const relatedServices: RelatedItem[] = [
  {
    title: 'IT Services',
    description: 'Managed security services.',
    href: '/it-services/',
  },
  {
    title: 'Cloud Migration',
    description: 'Secure cloud infrastructure.',
    href: '/cloud-migration/',
  },
  {
    title: 'IT Consulting',
    description: 'Security strategy consulting.',
    href: '/it-consulting/',
  },
]

export default function ITSecurityPage() {
  return (
    <main>
      <HeroWithAnimation
        title="IT Security Companies Protecting Your Business from Cyber Threats"
        description="Syntecho provides IT security services to protect your business from cyber threats. From security audits to threat monitoring, we deliver comprehensive security solutions."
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
              IT Security Services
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
              Why Choose Our IT Security Services
            </h2>
          </FadeIn>

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {[
              'Comprehensive threat and vulnerability assessment',
              'Multi-layered security architecture',
              'Incident response and threat monitoring',
              'Compliance with security standards',
              'Secure software development practices',
              'Ongoing security consulting and updates',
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
              Ready to Secure Your IT Infrastructure?
            </h2>
            <p className="mt-4 text-lg text-muted-foreground max-w-2xl">
              Let's develop a comprehensive security strategy that protects your business and data.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3 text-base font-medium text-primary-foreground transition-all hover:bg-primary/90 hover:shadow-lg hover:shadow-primary/25"
              >
                Start Your Security Assessment <ArrowRight className="h-5 w-5" />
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
