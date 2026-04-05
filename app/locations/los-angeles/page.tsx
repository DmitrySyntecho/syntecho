import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, CheckCircle2, MapPin } from 'lucide-react'
import { FadeIn } from '@/components/fade-in'

export const metadata: Metadata = {
  alternates: { canonical: '/locations/los-angeles' },
  title: 'Software Development Company in Los Angeles | Syntecho',
  description: 'Syntecho provides custom software development, AI automation, and digital transformation services for businesses in Los Angeles and Southern California.',
}

export default function LosAngelesPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden pt-28 pb-20 lg:pt-36 lg:pb-28">
        <div className="pointer-events-none absolute inset-0">
          <div className="grid-pattern absolute inset-0" />
          <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse 70% 50% at 50% 40%, oklch(0.58 0.23 290 / 0.15) 0%, transparent 70%)' }} />
        </div>
        <div className="relative mx-auto max-w-7xl px-6">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-center">
            <div className="flex flex-col gap-5">
              <FadeIn>
                <div className="flex items-center gap-2 text-primary">
                  <MapPin className="h-4 w-4" />
                  <span className="text-sm font-medium uppercase tracking-[0.2em]">Los Angeles, California</span>
                </div>
              </FadeIn>
              <FadeIn delay={100}>
                <h1 className="text-4xl md:text-5xl lg:text-[3.2rem] font-bold text-foreground text-balance leading-[1.1] tracking-tight">
                  Software Development Services in Los Angeles
                </h1>
              </FadeIn>
              <FadeIn delay={180}>
                <p className="text-lg text-muted-foreground leading-relaxed max-w-xl">
                  Syntecho builds custom software, AI automation, and digital platforms for LA businesses across entertainment, e-commerce, healthcare, and technology.
                </p>
              </FadeIn>
              <FadeIn delay={250}>
                <ul className="space-y-2.5">
                  {[
                    'Custom software and AI automation for LA businesses',
                    'Remote-first team with direct client communication',
                    'Sprint-based delivery with weekly progress updates',
                    'Full code ownership — no vendor lock-in',
                  ].map((item) => (
                    <li key={item} className="flex items-center gap-2.5 text-sm text-foreground/70">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-primary" />
                      {item}
                    </li>
                  ))}
                </ul>
              </FadeIn>
              <FadeIn delay={330}>
                <div className="pt-2 flex flex-wrap gap-4">
                  <Link href="/contact" className="inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/25 transition-all hover:bg-primary/90">
                    Get a Free Consultation <ArrowRight className="h-4 w-4" />
                  </Link>
                  <Link href="/custom-software-development" className="inline-flex items-center gap-2 rounded-xl border border-primary/50 px-6 py-3 text-sm font-semibold text-primary transition-all hover:bg-primary/10">
                    Our Services
                  </Link>
                </div>
              </FadeIn>
            </div>
            <FadeIn delay={200} className="hidden lg:grid grid-cols-2 gap-4">
              {[
                { value: '50+', label: 'Projects Delivered' },
                { value: '99%', label: 'Client Retention' },
                { value: '4-8mo', label: 'Avg. Time to Launch' },
                { value: '24/7', label: 'Support Available' },
              ].map((s) => (
                <div key={s.label} className="rounded-xl border border-border/50 bg-card/60 p-6 backdrop-blur-sm">
                  <div className="gradient-text-bright text-3xl font-bold">{s.value}</div>
                  <div className="mt-1 text-sm font-semibold text-foreground">{s.label}</div>
                </div>
              ))}
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-20 border-t border-border/30">
        <div className="mx-auto max-w-7xl px-6">
          <FadeIn>
            <span className="text-sm font-medium uppercase tracking-[0.2em] text-primary">What We Build</span>
            <h2 className="mt-4 text-3xl font-bold text-foreground text-balance">Services for Los Angeles Businesses</h2>
          </FadeIn>
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {[
              { title: 'Custom Software Development', href: '/custom-software-development', desc: 'Bespoke web apps, SaaS platforms, and internal tools built for your exact workflows.' },
              { title: 'AI Automation', href: '/services/ai-automation-services', desc: 'Intelligent process automation, document extraction, and AI-powered workflows.' },
              { title: 'ERP Implementation', href: '/erp-software-development', desc: 'Odoo and custom ERP systems to unify operations, inventory, and finance.' },
              { title: 'Web Development', href: '/web-development', desc: 'Scalable web applications and digital platforms built with modern frameworks.' },
              { title: 'API Integration', href: '/services/api-integration-services', desc: 'Connect your CRM, billing, and ops tools into one synchronized system.' },
              { title: 'IT Consulting', href: '/it-consulting', desc: 'Strategic technology guidance for architecture, vendor selection, and digital transformation.' },
            ].map((s) => (
              <Link key={s.title} href={s.href} className="rounded-xl border border-border/50 bg-background/50 p-6 hover:border-primary/50 hover:bg-primary/5 transition-all group">
                <h3 className="text-base font-bold text-foreground group-hover:text-primary transition-colors">{s.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{s.desc}</p>
                <ArrowRight className="mt-3 h-4 w-4 text-primary opacity-0 group-hover:opacity-100 transition-opacity" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 border-t border-border/30">
        <div className="mx-auto max-w-7xl px-6">
          <FadeIn className="rounded-xl border border-border/50 bg-gradient-to-r from-primary/10 to-primary/5 p-12 md:p-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground text-balance">
              Working with Los Angeles Businesses Remotely
            </h2>
            <p className="mt-4 text-lg text-muted-foreground max-w-2xl">
              We operate as a fully remote engineering partner with regular video syncs, transparent project tracking, and direct access to your team. Distance doesn't change the quality of the work.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link href="/contact" className="inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3 text-base font-medium text-primary-foreground transition-all hover:bg-primary/90 hover:shadow-lg hover:shadow-primary/25">
                Start a Conversation <ArrowRight className="h-5 w-5" />
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>
    </>
  )
}
