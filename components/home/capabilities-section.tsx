import Link from 'next/link'
import { Globe, Users, Phone, CreditCard, Workflow, Shield, ArrowRight } from 'lucide-react'
import { FadeIn } from '@/components/fade-in'

const capabilities = [
  {
    icon: Globe,
    title: 'Web & Web Apps',
    description: 'Custom websites and web applications built with modern frameworks for speed, scalability, and great UX.',
    href: '/services/custom-software-development',
  },
  {
    icon: Users,
    title: 'CRM Integration',
    description: 'HubSpot and Salesforce integrations that keep your sales pipeline clean and your data flowing.',
    href: '/services/crm-integration',
  },
  {
    icon: Phone,
    title: 'Call Tracking & Attribution',
    description: 'Connect call data to marketing campaigns so you know exactly what drives revenue.',
    href: '/services/call-tracking-attribution',
  },
  {
    icon: CreditCard,
    title: 'Payments & Accounting',
    description: 'Stripe and QuickBooks integrations that automate invoicing, reconciliation, and reporting.',
    href: '/services/payments-accounting',
  },
  {
    icon: Workflow,
    title: 'API Integrations & Automation',
    description: 'Connect any system with custom APIs and automated workflows that eliminate manual data entry.',
    href: '/services/api-integrations',
  },
  {
    icon: Shield,
    title: 'Cloud, Performance & Security',
    description: 'Cloudflare, AWS, and infrastructure hardening to keep your systems fast and protected.',
    href: '/services/cloud-performance-security',
  },
]

export function CapabilitiesSection() {
  return (
    <section className="relative py-24">
      <div className="mx-auto max-w-7xl px-6">
        <FadeIn>
          <div className="text-center">
            <span className="text-sm font-medium uppercase tracking-[0.2em] text-primary">What We Do</span>
            <h2 className="mt-4 text-3xl font-bold text-foreground md:text-4xl text-balance">
              End-to-end capabilities for modern businesses
            </h2>
            <p className="mx-auto mt-4 max-w-2xl leading-relaxed text-muted-foreground">
              From building your application to connecting every tool in your stack,
              we handle the full lifecycle.
            </p>
          </div>
        </FadeIn>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {capabilities.map((cap, index) => (
            <FadeIn key={cap.title} delay={index * 80}>
              <Link
                href={cap.href}
                className="card-glow group flex h-full flex-col rounded-2xl border border-border/50 bg-card p-6"
              >
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 ring-1 ring-primary/20">
                  <cap.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-lg font-semibold text-foreground">{cap.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                  {cap.description}
                </p>
                <div className="mt-4 flex items-center gap-1 text-sm font-medium text-primary opacity-0 transition-opacity group-hover:opacity-100">
                  Learn more <ArrowRight className="h-3.5 w-3.5" />
                </div>
              </Link>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  )
}
