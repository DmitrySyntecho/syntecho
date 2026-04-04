'use client'

import Link from 'next/link'
import { useState } from 'react'
import { ArrowRight, MapPin, CheckCircle2, ChevronRight } from 'lucide-react'
import { FadeIn } from '@/components/fade-in'
import { QuoteFormModal } from '@/components/quote-form-modal'

export interface CityServiceHeroProps {
  service: string
  serviceSlug: string
  city: string
  citySlug: string
  state: string
  region: string
  description: string
  bullets: string[]
}

export function CityServiceHero({
  service,
  serviceSlug,
  city,
  citySlug,
  state,
  region,
  description,
  bullets,
}: CityServiceHeroProps) {
  const [modalOpen, setModalOpen] = useState(false)

  return (
    <>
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
          {/* Breadcrumb */}
          <FadeIn>
            <nav className="mb-6 flex items-center gap-1.5 text-xs text-muted-foreground">
              <Link href="/" className="hover:text-primary transition-colors">Home</Link>
              <ChevronRight className="h-3 w-3" />
              <Link href={`/${serviceSlug}`} className="hover:text-primary transition-colors">{service}</Link>
              <ChevronRight className="h-3 w-3" />
              <span className="text-foreground/60">{city}</span>
            </nav>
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
                  {service} Company in {city}
                </h1>
              </FadeIn>

              <FadeIn delay={180}>
                <p className="text-lg text-muted-foreground leading-relaxed max-w-xl">
                  {description}
                </p>
              </FadeIn>

              <FadeIn delay={250}>
                <ul className="space-y-2.5">
                  {bullets.map((item) => (
                    <li key={item} className="flex items-center gap-2.5 text-sm text-foreground/70">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-primary" />
                      {item}
                    </li>
                  ))}
                </ul>
              </FadeIn>

              <FadeIn delay={330}>
                <div className="pt-2 flex flex-wrap items-center gap-4">
                  <button
                    onClick={() => setModalOpen(true)}
                    className="btn-primary gap-2"
                  >
                    Get a Free Consultation
                    <ArrowRight className="h-5 w-5" />
                  </button>
                  <Link
                    href={`/${citySlug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline"
                  >
                    <MapPin className="h-3.5 w-3.5" />
                    All {city} Services
                  </Link>
                </div>
                <p className="microcopy mt-3">No credit card required. Free 30-min call.</p>
              </FadeIn>
            </div>

            {/* Right: Context card */}
            <FadeIn delay={200} className="hidden lg:block">
              <div className="rounded-2xl border border-border/50 bg-card/60 p-8 backdrop-blur-sm space-y-6">
                <div>
                  <div className="text-xs font-medium uppercase tracking-[0.2em] text-primary mb-2">
                    Serving {region}
                  </div>
                  <h3 className="text-xl font-bold text-foreground">
                    {service} in {city}
                  </h3>
                  <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                    Syntecho delivers {service.toLowerCase()} services for businesses across {city}, {region}, and beyond. Every engagement starts with a free consultation.
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  {[
                    { value: '50+', label: 'Projects delivered' },
                    { value: '99%', label: 'Client satisfaction' },
                    { value: '4–8mo', label: 'Avg. time to launch' },
                    { value: '24/7', label: 'Support coverage' },
                  ].map((s) => (
                    <div key={s.label} className="rounded-xl border border-border/40 bg-background/50 p-4">
                      <div className="gradient-text-bright text-2xl font-bold">{s.value}</div>
                      <div className="mt-0.5 text-xs text-muted-foreground">{s.label}</div>
                    </div>
                  ))}
                </div>

                <div className="border-t border-border/40 pt-4">
                  <Link
                    href={`/${serviceSlug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
                  >
                    View all {service} services
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      <QuoteFormModal isOpen={modalOpen} onClose={() => setModalOpen(false)} />
    </>
  )
}
