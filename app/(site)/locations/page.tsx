import Link from 'next/link'
import type { Metadata } from 'next'
import { MapPin, ArrowRight, CheckCircle2 } from 'lucide-react'
import { FadeIn } from '@/components/fade-in'

export const metadata: Metadata = {
  title: 'Locations | Syntecho',
  description: 'View all locations served by Syntecho. We provide custom software development and IT consulting services across the United States.',
  alternates: {
    canonical: '/locations',
  },
  openGraph: {
    title: 'Locations | Syntecho',
    description: 'View all locations served by Syntecho. We provide custom software development and IT consulting services across the United States.',
    type: 'website',
    url: 'https://www.syntecho.com/locations',
  },
}

const locationsByState = [
  {
    state: 'Florida',
    abbreviation: 'FL',
    cities: [
      {
        name: 'West Palm Beach',
        href: '/west-palm-beach/',
        description: 'Our headquarters — we partner closely with South Florida businesses on software, AI, and ERP systems.',
        primary: true,
      },
      {
        name: 'Orlando',
        href: '/orlando/',
        description: 'Serving Orlando\'s tourism, tech, and healthcare sectors with custom software and AI automation.',
      },
      {
        name: 'Tampa',
        href: '/tampa/',
        description: 'Supporting Tampa Bay\'s finance, logistics, and SaaS companies with scalable business systems.',
      },
    ],
  },
  {
    state: 'Illinois',
    abbreviation: 'IL',
    cities: [
      {
        name: 'Chicago',
        href: '/chicago/',
        description: 'Serving Chicago enterprises across finance, logistics, healthcare, and manufacturing with custom software and AI solutions.',
      },
    ],
  },
  {
    state: 'New York',
    abbreviation: 'NY',
    cities: [
      {
        name: 'New York City',
        href: '/new-york/',
        description: 'Partnering with NYC fintech, media, and enterprise companies on scalable software systems and AI automation.',
      },
    ],
  },
  {
    state: 'Ohio',
    abbreviation: 'OH',
    cities: [
      {
        name: 'Cleveland',
        href: '/cleveland/',
        description: 'Supporting Cleveland manufacturers, healthcare organizations, and B2B companies with custom software built for long-term delivery and support.',
      },
    ],
  },
  {
    state: 'North Carolina',
    abbreviation: 'NC',
    cities: [
      {
        name: 'Raleigh',
        href: '/raleigh/',
        description: 'Serving Research Triangle businesses across life sciences, tech, and professional services.',
      },
    ],
  },
  {
    state: 'Tennessee',
    abbreviation: 'TN',
    cities: [
      {
        name: 'Nashville',
        href: '/nashville/',
        description: 'Partnering with Nashville\'s fast-growing healthcare, hospitality, and logistics companies.',
      },
    ],
  },
  {
    state: 'Texas',
    abbreviation: 'TX',
    cities: [
      {
        name: 'Dallas',
        href: '/locations/dallas/',
        description: 'Helping Dallas enterprises in finance, real estate, and retail modernize with custom software and ERP solutions.',
      },
      {
        name: 'Houston',
        href: '/houston/',
        description: 'Supporting Houston energy, healthcare, and logistics companies with enterprise software and AI-driven automation.',
      },
    ],
  },
  {
    state: 'California',
    abbreviation: 'CA',
    cities: [
      {
        name: 'Los Angeles',
        href: '/locations/los-angeles/',
        description: 'Building custom software for LA media, entertainment, e-commerce, and tech companies at scale.',
      },
    ],
  },
]

export default function LocationsPage() {
  return (
    <main className="bg-background">
      {/* Hero */}
      <section className="relative overflow-hidden pt-28 pb-20 lg:pt-36 lg:pb-28">
        <div className="pointer-events-none absolute inset-0">
          <div className="grid-pattern absolute inset-0" />
          <div
            className="absolute inset-0"
            style={{
              background: 'radial-gradient(ellipse 70% 50% at 50% 40%, oklch(0.58 0.23 290 / 0.15) 0%, transparent 70%)',
            }}
          />
        </div>
        <div className="relative mx-auto max-w-7xl px-6">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-center">
            {/* Left */}
            <div className="flex flex-col gap-5">
              <FadeIn>
                <div className="flex items-center gap-2 text-primary">
                  <MapPin size={16} />
                  <span className="text-sm font-medium uppercase tracking-[0.2em]">Locations</span>
                </div>
              </FadeIn>
              <FadeIn delay={100}>
                <h1 className="text-4xl md:text-5xl lg:text-[3.2rem] font-bold text-foreground text-balance leading-[1.1] tracking-tight">
                  Locations We Serve
                </h1>
              </FadeIn>
              <FadeIn delay={180}>
                <p className="text-lg text-muted-foreground leading-relaxed max-w-xl">
                  Syntecho provides custom software development, AI solutions, and enterprise IT services to businesses nationwide — with deep roots in Florida, the Carolinas, and Tennessee.
                </p>
              </FadeIn>
              <FadeIn delay={250}>
                <ul className="space-y-2.5">
                  {[
                    'Remote-first team serving clients in all 50 states',
                    'Headquarters in West Palm Beach, Florida',
                    'Sprint-based delivery with weekly client updates',
                    'Full code and data ownership — no vendor lock-in',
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
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/25 transition-all hover:bg-primary/90"
                  >
                    Book a Consultation <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </FadeIn>
            </div>
            {/* Right: stat cards */}
            <FadeIn delay={200} className="hidden lg:grid grid-cols-2 gap-4">
              {[
                { value: '10', label: 'Cities Served' },
                { value: 'US-Wide', label: 'Remote Coverage' },
                { value: 'FL HQ', label: 'West Palm Beach' },
                { value: '50+', label: 'Projects Delivered' },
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

      {/* State Accordion */}
      <section className="py-20 px-4 md:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          <FadeIn>
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-primary mb-8">
              Browse by State
            </p>
          </FadeIn>
          <div className="space-y-4">
            {locationsByState.map((stateData, i) => (
              <FadeIn key={stateData.state} delay={i * 0.05}>
                <details
                  className="group rounded-xl border border-border/50 overflow-hidden"
                  open={i === 0}
                >
                  <summary className="flex items-center justify-between p-6 bg-background hover:bg-primary/5 transition-colors cursor-pointer list-none">
                    <div className="flex items-center gap-3">
                      <span className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-primary/10 text-primary font-bold text-sm shrink-0">
                        {stateData.abbreviation}
                      </span>
                      <div>
                        <h2 className="text-xl font-bold text-foreground">
                          {stateData.state}
                        </h2>
                        <p className="text-sm text-muted-foreground">
                          {stateData.cities.length} {stateData.cities.length === 1 ? 'city' : 'cities'}
                        </p>
                      </div>
                    </div>
                    <svg
                      className="h-5 w-5 text-muted-foreground transition-transform duration-200 group-open:rotate-180"
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="m6 9 6 6 6-6" />
                    </svg>
                  </summary>

                  <div className="border-t border-border/50 divide-y divide-border/30">
                    {stateData.cities.map((city) => (
                      <Link
                        key={city.href}
                        href={city.href}
                        className="flex items-center justify-between p-5 pl-8 hover:bg-primary/5 transition-colors group/city"
                      >
                        <div className="flex items-start gap-3">
                          <MapPin className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                          <div>
                            <div className="flex items-center gap-2">
                              <span className="font-semibold text-foreground group-hover/city:text-primary transition-colors">
                                {city.name}
                              </span>
                              {city.primary && (
                                <span className="text-xs bg-primary/15 text-primary px-2 py-0.5 rounded-full font-medium">
                                  HQ
                                </span>
                              )}
                            </div>
                            <p className="text-sm text-muted-foreground mt-0.5">{city.description}</p>
                          </div>
                        </div>
                        <ArrowRight className="h-4 w-4 text-muted-foreground group-hover/city:text-primary transition-all group-hover/city:translate-x-1 shrink-0 ml-4" />
                      </Link>
                    ))}
                  </div>
                </details>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4 md:px-6 lg:px-8 border-t border-border/30 bg-gradient-to-br from-primary/5 via-background to-background">
        <div className="max-w-4xl mx-auto text-center">
          <FadeIn>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 text-balance">
              Don&apos;t See Your City?
            </h2>
            <p className="text-lg text-foreground/70 mb-8 max-w-xl mx-auto">
              We serve businesses nationwide with remote software development services. Get in touch and we&apos;ll discuss how we can help your business.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 bg-primary text-primary-foreground font-semibold rounded-xl hover:bg-primary/90 transition-all duration-200 hover:shadow-lg hover:shadow-primary/25"
            >
              Get a Free Consultation <ArrowRight size={18} />
            </Link>
          </FadeIn>
        </div>
      </section>
    </main>
  )
}
