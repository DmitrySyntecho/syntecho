import type { Metadata } from 'next'
import { CheckCircle2, Shield, AlertTriangle, Lock, Users, BarChart3 } from 'lucide-react'
import Link from 'next/link'
import { HeroWithAnimation } from '@/components/hero-with-animation'
import { RelatedServices, type RelatedItem } from '@/components/related-services'
import { AreasWeServe, type AreaLocation } from '@/components/areas-we-serve'
import { FadeIn } from '@/components/fade-in'
import { ArrowRight } from 'lucide-react'

export const metadata: Metadata = {
  alternates: {
    canonical: '/it-security-services',
  },
  title: 'IT Security Solutions & Services in USA| Syntecho',
  description: "Protect your business with Syntecho's IT security services in the USA, safeguarding your infrastructure and sensitive data from evolving cyber threats.",
  keywords: 'IT security services, cybersecurity, security consulting, penetration testing, security audit',
  openGraph: {
    title: 'IT Security Solutions & Services in USA| Syntecho',
    description: "Protect your business with Syntecho's IT security services in the USA, safeguarding your infrastructure and sensitive data from evolving cyber threats.",
    type: 'website',
  },
}

const servicesOffered = [
  {
    icon: Shield,
    title: 'Security Architecture',
    description: 'We design layered security frameworks tailored to your infrastructure, ensuring every network segment, application, and endpoint is protected against modern threats.',
  },
  {
    icon: AlertTriangle,
    title: 'Threat Assessment',
    description: 'Our experts conduct in-depth vulnerability scans and risk analyses to identify weaknesses before attackers do, delivering a prioritized remediation roadmap.',
  },
  {
    icon: Lock,
    title: 'Penetration Testing',
    description: 'We simulate real-world cyberattacks against your systems to uncover exploitable vulnerabilities and validate the effectiveness of your existing defenses.',
  },
  {
    icon: Users,
    title: 'Access Management',
    description: 'We implement identity and access management solutions—including MFA and least-privilege policies—to ensure only authorized users can reach sensitive resources.',
  },
  {
    icon: BarChart3,
    title: 'Monitoring & Response',
    description: 'Our 24/7 security operations center continuously monitors your environment for anomalies and responds to incidents in real time to minimize damage and downtime.',
  },
  {
    icon: CheckCircle2,
    title: 'Compliance',
    description: 'We guide your organization through SOC 2, HIPAA, ISO 27001, and other regulatory frameworks, delivering the documentation and controls needed to pass audits.',
  },
]

const relatedServices: RelatedItem[] = [
  {
    title: 'IT Services',
    description: 'End-to-end managed IT services including infrastructure support, help desk, and proactive monitoring to keep your business running smoothly.',
    href: '/it-services/',
  },
  {
    title: 'Cloud Migration',
    description: 'Secure, structured migration of your on-premises workloads to AWS, Azure, or GCP with minimal disruption and built-in security controls.',
    href: '/cloud-migration/',
  },
  {
    title: 'IT Consulting',
    description: 'Strategic technology advisory services that align your IT investments with business goals and help you navigate complex infrastructure decisions.',
    href: '/it-consulting/',
  },
]

const securityLocations: AreaLocation[] = [
  { name: 'Chicago', href: '/it-security-services/chicago' },
  { name: 'Cleveland', href: '/it-security-services/cleveland' },
  { name: 'Dallas', href: '/it-security-services/dallas' },
  { name: 'Houston', href: '/it-security-services/houston' },
  { name: 'New York', href: '/it-security-services/new-york' },
  { name: 'Nashville', href: '/it-security-services/nashville' },
  { name: 'Orlando', href: '/it-security-services/orlando' },
  { name: 'Raleigh', href: '/it-security-services/raleigh' },
  { name: 'Tampa', href: '/it-security-services/tampa' },
  { name: 'West Palm Beach', href: '/it-security-services/west-palm-beach' },
]

export default function ITSecurityPage() {
  return (
    <main>
      <HeroWithAnimation
        title="IT Security Services Company in United States"
        description="Syntecho provides IT security services to protect your business from cyber threats. From security audits to threat monitoring, we deliver comprehensive security solutions."
        bullets={[
          'Vulnerability assessments and penetration testing',
          '24/7 security monitoring and incident response',
          'SOC 2, HIPAA, and ISO 27001 compliance support',
          'Endpoint protection and identity access management',
        ]}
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
      <AreasWeServe locations={securityLocations} />
    </main>
  )
}
