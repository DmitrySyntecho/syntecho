import Link from 'next/link'
import type { Metadata } from 'next'
import { MapPin, ArrowRight } from 'lucide-react'
import { FadeIn } from '@/components/fade-in'

export const metadata: Metadata = {
  title: 'Locations | Software Development Company | Syntecho',
  description: 'View all locations served by Syntecho. We provide custom software development and IT consulting services across the United States.',
  alternates: {
    canonical: '/locations',
  },
  openGraph: {
    title: 'Locations | Software Development Company | Syntecho',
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
        href: '/custom-software-development/west-palm-beach/',
        description: 'View all locations served by Syntecho. We provide custom software development and IT consulting services across the United States.',
        primary: true,
      },
      {
        name: 'Orlando',
        href: '/custom-software-development/orlando/',
        description: 'View all locations served by Syntecho. We provide custom software development and IT consulting services across the United States.',
      },
      {
        name: 'Tampa',
        href: '/custom-software-development/tampa/',
        description: 'View all locations served by Syntecho. We provide custom software development and IT consulting services across the United States.',
      },
    ],
  },
  {
    state: 'North Carolina',
    abbreviation: 'NC',
    cities: [
      {
        name: 'Raleigh',
        href: '/custom-software-development/raleigh/',
        description: 'View all locations served by Syntecho. We provide custom software development and IT consulting services across the United States.',
      },
    ],
  },
  {
    state: 'Tennessee',
    abbreviation: 'TN',
    cities: [
      {
        name: 'Nashville',
        href: '/custom-software-development/nashville/',
        description: 'View all locations served by Syntecho. We provide custom software development and IT consulting services across the United States.',
      },
    ],
  },
]

export default function LocationsPage() {
  return (
    <main className="bg-background">
      {/* Hero */}
      <section className="py-24 px-4 md:px-6 lg:px-8 bg-gradient-to-br from-primary/5 via-background to-background border-b border-border/30">
        <div className="max-w-4xl mx-auto">
          <FadeIn>
            <div className="flex items-center gap-2 mb-4 text-primary">
              <MapPin size={18} />
              <span className="text-sm font-semibold uppercase tracking-wider">Locations</span>
            </div>
            <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-6 text-balance leading-tight">
              Locations We Serve
            </h1>
            <p className="text-xl text-foreground/70 text-balance leading-relaxed max-w-2xl">
              Syntecho provides custom software development, AI solutions, and enterprise IT services to businesses across the United States.
            </p>
          </FadeIn>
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
