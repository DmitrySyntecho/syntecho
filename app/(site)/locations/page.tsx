import Link from 'next/link'
import type { Metadata } from 'next'
import { MapPin, ArrowRight, ChevronDown } from 'lucide-react'
import { PageHero } from '@/components/redesign/kit/page-hero'
import { Section, CtaBand, CtaLink } from '@/components/redesign/kit/blocks'
import { Reveal } from '@/components/redesign/motion'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  title: 'Locations | Syntecho',
  description: 'View all locations served by Syntecho. We provide custom software development and IT consulting services across the United States.',
  alternates: {
    canonical: '/locations',
  },
  openGraph: {
    images: ogImage('Locations | Syntecho', '/locations'),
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
        href: '/dallas/',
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
    <main>
      <PageHero
        kicker="Locations"
        title="Locations We Serve"
        description="Syntecho provides custom software development, AI solutions, and enterprise IT services to businesses nationwide — with deep roots in Florida, the Carolinas, and Tennessee."
        bullets={[
          'Remote-first team serving clients in all 50 states',
          'Headquarters in West Palm Beach, Florida',
          'Sprint-based delivery with weekly client updates',
          'Full code and data ownership — no vendor lock-in',
        ]}
        cta={{ label: 'Book a Consultation', href: '/contact' }}
        scene="locations"
        asideBelow={
          <dl className="hidden grid-cols-2 gap-3 lg:grid">
            {[
              { value: '10', label: 'Cities Served' },
              { value: 'US-Wide', label: 'Remote Coverage' },
              { value: 'FL HQ', label: 'West Palm Beach' },
              { value: '50+', label: 'Projects Delivered' },
            ].map((s) => (
              <div key={s.label} className="flex flex-col gap-1 rounded-[16px] p-5" style={{ boxShadow: '0 0 0 1px var(--rd-line-dark) inset' }}>
                <dt className="order-2 text-[14px]" style={{ color: 'var(--rd-on-dark-3)' }}>
                  {s.label}
                </dt>
                <dd className="order-1 text-[28px] font-medium leading-none tracking-[-0.03em] text-white">{s.value}</dd>
              </div>
            ))}
          </dl>
        }
      />

      <Section tone="white" title="Browse by State">
        <Reveal from="up" stagger={0.05} className="flex max-w-[880px] flex-col gap-3">
          {locationsByState.map((stateData, i) => (
            <details
              key={stateData.state}
              data-reveal-item
              className="group overflow-hidden rounded-[18px]"
              style={{ boxShadow: '0 0 0 1px var(--rd-line) inset' }}
              open={i === 0}
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5 transition-colors hover:bg-[color:var(--rd-paper)] md:p-6">
                <div className="flex items-center gap-4">
                  <span
                    className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-[12px] font-mono text-[13px] text-white"
                    style={{ background: 'var(--rd-ink)' }}
                  >
                    {stateData.abbreviation}
                  </span>
                  <div>
                    <h2 className="rd-h3">{stateData.state}</h2>
                    <p className="text-[14px]" style={{ color: 'var(--rd-text-3)' }}>
                      {stateData.cities.length} {stateData.cities.length === 1 ? 'city' : 'cities'}
                    </p>
                  </div>
                </div>
                <ChevronDown className="h-5 w-5 shrink-0 transition-transform duration-300 group-open:rotate-180" style={{ color: 'var(--rd-text-3)' }} />
              </summary>

              <div className="border-t" style={{ borderColor: 'var(--rd-line)' }}>
                {stateData.cities.map((city) => (
                  <Link
                    key={city.href}
                    href={city.href}
                    className="group/city flex items-center justify-between border-b p-5 pl-6 transition-colors last:border-b-0 hover:bg-[color:var(--rd-paper)] md:pl-8"
                    style={{ borderColor: 'var(--rd-line)' }}
                  >
                    <div className="flex items-start gap-3">
                      <MapPin className="mt-1 h-4 w-4 shrink-0" style={{ color: 'var(--rd-accent)' }} />
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-[17px] font-medium transition-colors group-hover/city:text-[color:var(--rd-accent)]">{city.name}</span>
                          {city.primary && (
                            <span className="rounded-full px-2 py-0.5 font-mono text-[11px]" style={{ background: 'var(--rd-paper)', color: 'var(--rd-accent)' }}>
                              HQ
                            </span>
                          )}
                        </div>
                        <p className="mt-1 text-[15px] leading-snug" style={{ color: 'var(--rd-text-2)' }}>
                          {city.description}
                        </p>
                      </div>
                    </div>
                    <ArrowRight className="ml-4 h-4 w-4 shrink-0 transition-all group-hover/city:translate-x-1" style={{ color: 'var(--rd-text-3)' }} />
                  </Link>
                ))}
              </div>
            </details>
          ))}
        </Reveal>
      </Section>

      <CtaBand
        title="Don't See Your City?"
        text="We serve businesses nationwide with remote software development services. Get in touch and we'll discuss how we can help your business."
        action={<CtaLink href="/contact">Get a Free Consultation</CtaLink>}
      />
    </main>
  )
}
