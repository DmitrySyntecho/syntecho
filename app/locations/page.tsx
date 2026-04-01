import Link from 'next/link'
import type { Metadata } from 'next'
import { MapPin, ArrowRight } from 'lucide-react'
import { FadeIn } from '@/components/fade-in'

export const metadata: Metadata = {
  alternates: {
    canonical: '/locations',
  },
  title: 'Custom Software Development by Location | Syntecho',
  description: 'Custom software development company in West Palm Beach, Florida, serving South Florida including Boca Raton, Fort Lauderdale, and Miami. Remote services available nationwide.',
  keywords: 'custom software development locations, local software company West Palm Beach, software development South Florida, local software companies',
  openGraph: {
    title: 'Custom Software Development Company in West Palm Beach, FL | Syntecho',
    description: 'Local software development in West Palm Beach and South Florida. Remote services nationwide.',
    type: 'website',
    url: 'https://syntecho.dev/locations',
  },
}

const locations = [
  {
    city: 'West Palm Beach',
    state: 'FL',
    href: '/locations/west-palm-beach-fl',
    type: 'primary',
    industries: ['Financial Services', 'Real Estate', 'Healthcare', 'Hospitality'],
    description: 'Our headquarters at 700 S. Rosemary Ave, Suite 204. Serving South Florida including Boca Raton, Fort Lauderdale, and Miami with on-site consultations and local team expertise.',
  },
  {
    city: 'Orlando',
    state: 'FL',
    href: '/locations/orlando-fl',
    type: 'remote',
    industries: ['Hospitality & Tourism', 'Healthcare', 'Real Estate', 'Financial Services'],
    description: 'Remote software development for Orlando businesses. Specialized expertise in hospitality, tourism, healthcare, and financial services.',
  },
  {
    city: 'Tampa',
    state: 'FL',
    href: '/locations/tampa-fl',
    type: 'remote',
    industries: ['Insurance', 'Maritime & Logistics', 'Manufacturing', 'Business Services'],
    description: 'Remote software development for Tampa companies. Expertise in insurance, maritime, manufacturing, and logistics industries.',
  },
  {
    city: 'Raleigh',
    state: 'NC',
    href: '/locations/raleigh-nc',
    type: 'remote',
    industries: ['Technology', 'SaaS', 'Biotech', 'Life Sciences'],
    description: 'Remote software development for Raleigh and Research Triangle tech companies. SaaS, biotech, and life sciences expertise.',
  },
  {
    city: 'Nashville',
    state: 'TN',
    href: '/locations/nashville-tn',
    type: 'remote',
    industries: ['Entertainment', 'Music', 'Healthcare', 'Creative Services'],
    description: 'Remote software development for Nashville entertainment and healthcare companies. Music industry and creative business expertise.',
  },
  {
    city: 'Salt Lake City',
    state: 'UT',
    href: '/locations/salt-lake-city-ut',
    type: 'remote',
    industries: ['Finance', 'Technology', 'Outdoor Recreation', 'Manufacturing'],
    description: 'Remote software development for Salt Lake City financial and tech companies. Finance and fintech expertise.',
  },
]

export default function LocationsPage() {
  const primaryLocation = locations.find(l => l.type === 'primary')
  const remoteLocations = locations.filter(l => l.type === 'remote')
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
              Custom Software Development Company in West Palm Beach
            </h1>
            <p className="text-xl text-foreground/70 mb-8 text-balance leading-relaxed max-w-2xl">
              We're based in West Palm Beach, Florida, serving South Florida and nationwide with remote development services. Choose your location to learn how we serve your market.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Primary Location - West Palm Beach */}
      <section className="py-12 px-4 md:px-6 lg:px-8 bg-gradient-to-br from-primary/10 via-primary/5 to-background">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-2xl font-bold text-foreground mb-8">Our Office</h2>
          <FadeIn>
            {primaryLocation && (
              <Link href={primaryLocation.href}>
                <div className="p-8 rounded-lg border-2 border-primary bg-gradient-to-br from-primary/10 to-primary/5 hover:from-primary/15 hover:to-primary/10 transition-all duration-200 cursor-pointer group">
                  <div className="flex items-start justify-between mb-6">
                    <div>
                      <div className="inline-flex items-center gap-2 px-3 py-1 bg-primary/20 border border-primary/40 rounded-full text-sm font-semibold text-primary mb-4">
                        Local Presence
                      </div>
                      <h2 className="text-4xl font-bold text-foreground group-hover:text-primary transition-colors mb-2">
                        {primaryLocation.city}, {primaryLocation.state}
                      </h2>
                      <p className="text-lg text-foreground/70">{primaryLocation.description}</p>
                    </div>
                    <ArrowRight size={28} className="text-primary/60 group-hover:text-primary transition-colors flex-shrink-0" />
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {primaryLocation.industries.map((industry) => (
                      <span key={industry} className="px-3 py-1 bg-background/80 text-foreground/70 text-sm rounded-full">
                        {industry}
                      </span>
                    ))}
                  </div>
                </div>
              </Link>
            )}
          </FadeIn>
        </div>
      </section>

      {/* Remote Locations */}
      <section className="py-24 px-4 md:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-2xl font-bold text-foreground mb-8">Serving Nationwide with Remote Development</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {remoteLocations.map((location, i) => (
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
