import Link from 'next/link'
import type { Metadata } from 'next'
import { MapPin, ArrowRight } from 'lucide-react'
import { FadeIn } from '@/components/fade-in'

export const metadata: Metadata = {
  title: 'Custom Software Development by Location | Syntecho',
  description: 'Custom software development services in Orlando, Tampa, Raleigh, Nashville, and Salt Lake City. Local expertise, enterprise solutions.',
  keywords: 'custom software development locations, local software companies, software development Orlando Tampa Raleigh Nashville',
  openGraph: {
    title: 'Custom Software Development Services by Location',
    description: 'Find local custom software development services in your city.',
    type: 'website',
    url: 'https://syntecho.com/locations',
  },
}

const locations = [
  {
    city: 'Orlando',
    state: 'FL',
    href: '/locations/orlando-fl',
    industries: ['Hospitality & Tourism', 'Healthcare', 'Real Estate', 'Financial Services'],
    description: 'Custom software for Orlando's tourism, hospitality, healthcare, and financial services industries.',
  },
  {
    city: 'Tampa',
    state: 'FL',
    href: '/locations/tampa-fl',
    industries: ['Insurance', 'Maritime & Logistics', 'Manufacturing', 'Business Services'],
    description: 'Software solutions for Tampa's insurance, maritime, manufacturing, and logistics businesses.',
  },
  {
    city: 'Raleigh',
    state: 'NC',
    href: '/locations/raleigh-nc',
    industries: ['Technology & SaaS', 'Biotech & Life Sciences', 'Business Services', 'Education'],
    description: 'Tech-forward software development for Raleigh's growing tech and biotech sectors.',
  },
  {
    city: 'Nashville',
    state: 'TN',
    href: '/locations/nashville-tn',
    industries: ['Entertainment & Media', 'Healthcare', 'Music & Creative', 'Real Estate'],
    description: 'Custom solutions for Nashville's entertainment, healthcare, and creative industries.',
  },
  {
    city: 'Salt Lake City',
    state: 'UT',
    href: '/locations/salt-lake-city-ut',
    industries: ['Finance & Wealth Management', 'Technology', 'Outdoor & Recreation', 'Energy'],
    description: 'Software development for Salt Lake City's finance, tech, and outdoor recreation sectors.',
  },
]

export default function LocationsPage() {
  return (
    <main className="bg-background">
      {/* Hero */}
      <section className="py-24 px-4 md:px-6 lg:px-8 bg-gradient-to-br from-primary/5 via-background to-background">
        <div className="max-w-4xl mx-auto">
          <FadeIn>
            <div className="flex items-center gap-2 mb-4 text-primary">
              <MapPin size={20} />
              <span className="text-sm font-semibold uppercase tracking-wider">Locations</span>
            </div>
            <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-6 text-balance leading-tight">
              Local Custom Software Development
            </h1>
            <p className="text-xl text-foreground/70 mb-8 text-balance leading-relaxed max-w-2xl">
              We work with businesses across the United States. Select your location to learn how we serve your local market.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Locations Grid */}
      <section className="py-24 px-4 md:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {locations.map((location, i) => (
              <FadeIn key={i} delay={i * 50}>
                <Link href={location.href}>
                  <div className="h-full p-8 rounded-lg border border-border/50 hover:border-primary hover:bg-primary/5 transition-all duration-200 cursor-pointer group">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h2 className="text-3xl font-bold text-foreground group-hover:text-primary transition-colors">
                          {location.city}
                        </h2>
                        <p className="text-lg text-foreground/60">{location.state}</p>
                      </div>
                      <ArrowRight size={24} className="text-foreground/30 group-hover:text-primary transition-colors" />
                    </div>
                    <p className="text-foreground/70 mb-6 leading-relaxed">{location.description}</p>
                    <div className="space-y-2">
                      <p className="text-sm font-semibold uppercase tracking-wider text-foreground/60">Industries Served</p>
                      <div className="flex flex-wrap gap-2">
                        {location.industries.map((industry, j) => (
                          <span key={j} className="text-xs bg-primary/10 text-primary px-3 py-1 rounded-full">
                            {industry}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </Link>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-4 md:px-6 lg:px-8 bg-gradient-to-br from-primary/5 via-primary/2 to-background">
        <div className="max-w-4xl mx-auto text-center">
          <FadeIn>
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6 text-balance">Ready to Get Started?</h2>
            <p className="text-xl text-foreground/70 mb-8 text-balance max-w-2xl mx-auto">
              Choose your location above to learn more, or schedule a free consultation with our team.
            </p>
            <Link href="/qualify?type=location-inquiry" className="inline-flex items-center gap-2 px-8 py-4 bg-primary text-primary-foreground font-semibold rounded-lg hover:bg-primary/90 transition-all duration-200">
              Schedule Free Consultation <ArrowRight size={20} />
            </Link>
          </FadeIn>
        </div>
      </section>
    </main>
  )
}
