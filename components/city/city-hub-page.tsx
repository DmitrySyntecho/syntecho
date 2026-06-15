'use client'

import Link from 'next/link'
import { useState } from 'react'
import {
  ArrowRight, MapPin, CheckCircle2,
  Code, Globe, Brain, Smartphone, Target, Lightbulb,
  Layers, Settings, Shield, BarChart3, Users, Cloud,
} from 'lucide-react'
import { FadeIn } from '@/components/fade-in'
import { QuoteFormModal } from '@/components/quote-form-modal'
import { Breadcrumbs } from '@/components/breadcrumbs'

const services = [
  {
    title: 'Custom Software Development',
    description: 'Enterprise software built around your exact processes',
    icon: Code,
    slug: 'custom-software-development',
  },
  {
    title: 'Web Development',
    description: 'Scalable web platforms and conversion-optimized sites',
    icon: Globe,
    slug: 'web-development',
  },
  {
    title: 'AI Software Development',
    description: 'Intelligent automation and AI-powered business systems',
    icon: Brain,
    slug: 'ai-software-development',
  },
  {
    title: 'Mobile App Development',
    description: 'Native iOS and Android apps for your business',
    icon: Smartphone,
    slug: 'mobile-app-development',
  },
  {
    title: 'IT Consulting',
    description: 'Strategic technology guidance aligned to your goals',
    icon: Target,
    slug: 'it-consulting',
  },
  {
    title: 'Software Consulting',
    description: 'Expert software architecture and technical strategy',
    icon: Lightbulb,
    slug: 'software-consulting',
  },
  {
    title: 'ERP Software Development',
    description: 'Business systems and ERP implementation services',
    icon: Layers,
    slug: 'erp-software-development',
  },
  {
    title: 'Odoo Development',
    description: 'Odoo ERP implementation, customization, and integration',
    icon: Settings,
    slug: 'odoo-development',
  },
  {
    title: 'Healthcare Software',
    description: 'HIPAA-compliant platforms for healthcare organizations',
    icon: Shield,
    slug: 'healthcare-software-development',
  },
  {
    title: 'Fintech Software',
    description: 'Secure, compliant financial technology solutions',
    icon: BarChart3,
    slug: 'fintech-software-development',
  },
  {
    title: 'IT Outsourcing',
    description: 'Dedicated engineering teams and managed IT services',
    icon: Users,
    slug: 'it-outsourcing',
  },
  {
    title: 'Cloud Migration',
    description: 'Secure zero-downtime migration to AWS, Azure, or GCP',
    icon: Cloud,
    slug: 'cloud-migration',
  },
]

const heroStats = [
  { value: '50+', label: 'Projects Delivered', sub: 'Across industries' },
  { value: '99%', label: 'Client Satisfaction', sub: 'Based on reviews' },
  { value: '4–8mo', label: 'Avg. Time to Launch', sub: 'From kick-off to live' },
  { value: '24/7', label: 'Support Available', sub: 'Post-launch coverage' },
]

export interface CityHubPageProps {
  city: string
  state: string
  region: string
  slug: string
  description: string
}

export function CityHubPage({ city, state, region, slug, description }: CityHubPageProps) {
  const [modalOpen, setModalOpen] = useState(false)

  return (
    <>
      {/* ── Hero ───────────────────────────────────────── */}
      <section className="relative overflow-hidden pt-28 pb-20 lg:pt-36 lg:pb-28">
        <div className="pointer-events-none absolute inset-0">
          <div className="grid-pattern absolute inset-0" />
          <div
            className="absolute inset-0"
            style={{
              background:
                'radial-gradient(ellipse 70% 50% at 50% 40%, oklch(0.58 0.23 290 / 0.15) 0%, transparent 70%)',
            }}
          />
        </div>

        <div className="relative mx-auto max-w-7xl px-6">
          {/* Breadcrumb: Syntecho > City */}
          <FadeIn>
            <Breadcrumbs items={[{ label: 'Syntecho', href: '/' }, { label: city }]} />
          </FadeIn>

          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-center">
            {/* Left: Copy */}
            <div className="flex flex-col gap-5">
              <FadeIn>
                <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3 py-1">
                  <MapPin className="h-3.5 w-3.5 text-primary" />
                  <span className="text-xs font-medium uppercase tracking-wider text-primary">
                    {city}, {state}
                  </span>
                </div>
              </FadeIn>

              <FadeIn delay={100}>
                <h1 className="text-4xl md:text-5xl lg:text-[3.2rem] font-bold text-foreground text-balance leading-[1.1] tracking-tight">
                  Software Development Company in {city}
                </h1>
              </FadeIn>

              <FadeIn delay={180}>
                <p className="text-lg text-muted-foreground leading-relaxed max-w-xl">
                  {description}
                </p>
              </FadeIn>

              <FadeIn delay={250}>
                <ul className="space-y-2.5">
                  {[
                    'Custom software built for your exact business processes',
                    'AI automation that eliminates repetitive manual tasks',
                    'ERP & CRM integrations that unify your operations',
                    'Transparent delivery with weekly demos and clear milestones',
                  ].map((item) => (
                    <li key={item} className="flex items-center gap-2.5 text-sm text-foreground/70">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-primary" />
                      {item}
                    </li>
                  ))}
                </ul>
              </FadeIn>

              <FadeIn delay={330}>
                <div className="pt-2">
                  <button
                    onClick={() => setModalOpen(true)}
                    className="btn-primary gap-2"
                  >
                    Get a Free Consultation
                    <ArrowRight className="h-5 w-5" />
                  </button>
                  <p className="microcopy">No credit card required. Free 30-min call.</p>
                </div>
              </FadeIn>
            </div>

            {/* Right: Stats grid */}
            <FadeIn delay={200} className="hidden lg:grid grid-cols-2 gap-4">
              {heroStats.map((s) => (
                <div
                  key={s.label}
                  className="rounded-xl border border-border/50 bg-card/60 p-6 backdrop-blur-sm"
                >
                  <div className="gradient-text-bright text-3xl font-bold">{s.value}</div>
                  <div className="mt-1 text-sm font-semibold text-foreground">{s.label}</div>
                  <div className="mt-0.5 text-xs text-muted-foreground">{s.sub}</div>
                </div>
              ))}
            </FadeIn>
          </div>
        </div>
      </section>

      {/* ── Services Grid ──────────────────────────────── */}
      <section className="py-20 border-t border-border/30">
        <div className="mx-auto max-w-7xl px-6">
          <FadeIn>
            <span className="text-sm font-medium uppercase tracking-[0.2em] text-primary">
              Services
            </span>
            <h2 className="mt-4 text-3xl font-bold text-foreground text-balance">
              Software Development Services in {city}
            </h2>
          </FadeIn>

          <div className="mt-12 grid gap-4 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service, idx) => {
              const Icon = service.icon
              return (
                <FadeIn key={service.slug} delay={idx * 40}>
                  <Link
                    href={`/${service.slug}/${slug}`}
                    className="group flex flex-col gap-3 rounded-xl border border-border/50 bg-background/50 p-6 hover:border-primary/50 hover:bg-primary/5 transition-all h-full"
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                      <Icon className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-bold text-foreground group-hover:text-primary transition-colors">
                        {service.title}
                      </h3>
                      <p className="mt-1 text-sm text-muted-foreground">{service.description}</p>
                    </div>
                    <div className="mt-auto flex items-center gap-1 text-xs font-semibold text-primary opacity-0 group-hover:opacity-100 transition-opacity">
                      Learn more <ArrowRight className="h-3 w-3" />
                    </div>
                  </Link>
                </FadeIn>
              )
            })}
          </div>
        </div>
      </section>

      {/* ── Why Syntecho ──────────────────────────────── */}
      <section className="py-20 border-t border-border/30 bg-secondary/30">
        <div className="mx-auto max-w-7xl px-6">
          <FadeIn>
            <span className="text-sm font-medium uppercase tracking-[0.2em] text-primary">
              Why Us
            </span>
            <h2 className="mt-4 text-3xl font-bold text-foreground text-balance">
              Why {city} Businesses Choose Syntecho
            </h2>
          </FadeIn>

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {[
              {
                title: 'Local Market Expertise',
                desc: `We understand the industries and business challenges specific to ${region} and work closely with companies in your area.`,
              },
              {
                title: 'Enterprise-Grade Engineering',
                desc: 'Software built to scale with your business — not generic off-the-shelf platforms forced to fit your processes.',
              },
              {
                title: 'Full Code Ownership',
                desc: 'You own everything we build. No vendor lock-in, no licensing fees, no dependency on us to keep operating.',
              },
              {
                title: 'Transparent Delivery',
                desc: 'Weekly sprint demos, clear milestone tracking, and proactive communication so you always know exactly where things stand.',
              },
              {
                title: 'Outcome-Based Engagement',
                desc: 'We measure success by business results — faster operations, reduced costs, better visibility — not hours logged.',
              },
              {
                title: 'Post-Launch Support',
                desc: "We don't disappear after go-live. Managed support plans and SLA-backed response times keep your systems running.",
              },
            ].map((item, idx) => (
              <FadeIn key={item.title} delay={idx * 50}>
                <div className="flex gap-4">
                  <CheckCircle2 className="h-6 w-6 text-primary shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-foreground">{item.title}</p>
                    <p className="mt-1 text-sm text-muted-foreground">{item.desc}</p>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ───────────────────────────────────────── */}
      <section className="relative py-24">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent" />
        </div>
        <div className="relative mx-auto max-w-3xl px-6 text-center">
          <FadeIn>
            <h2 className="text-3xl font-bold text-foreground md:text-4xl text-balance">
              Ready to Build in {city}?
            </h2>
            <p className="mx-auto mt-4 max-w-xl leading-relaxed text-muted-foreground">
              Let&apos;s talk about your project. We&apos;ll evaluate your needs and give you a clear path forward — no pressure, no commitment required.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <button
                onClick={() => setModalOpen(true)}
                className="btn-primary gap-2"
              >
                Get a Free Consultation
                <ArrowRight className="h-4 w-4" />
              </button>
              <Link
                href="/work"
                className="inline-flex items-center gap-2 rounded-xl border border-primary/50 px-7 py-3.5 text-sm font-semibold text-primary transition-all hover:bg-primary/10"
              >
                View Our Work
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>

      <QuoteFormModal isOpen={modalOpen} onClose={() => setModalOpen(false)} />
    </>
  )
}
