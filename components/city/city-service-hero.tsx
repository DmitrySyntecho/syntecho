'use client'

import Link from 'next/link'
import { useState } from 'react'
import { ArrowRight, MapPin } from 'lucide-react'
import { QuoteFormModal } from '@/components/quote-form-modal'
import { PageHero } from '@/components/redesign/kit/page-hero'

export interface CityServiceHeroProps {
  service: string
  serviceSlug: string
  city: string
  citySlug: string
  state: string
  region: string
  h1?: string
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
  h1,
  description,
  bullets,
}: CityServiceHeroProps) {
  const [modalOpen, setModalOpen] = useState(false)

  return (
    <>
      <PageHero
        crumbs={[
          { label: 'Syntecho', href: '/' },
          { label: city, href: `/${citySlug}` },
          { label: service },
        ]}
        kicker={`${city}, ${state} · Serving ${region}`}
        title={h1 ?? `${service} Company in ${city}`}
        description={description}
        bullets={bullets}
        cta={{ label: 'Get a Free Consultation', onClick: () => setModalOpen(true) }}
        secondary={{ label: `All ${city} Services`, href: `/${citySlug}`, icon: <MapPin className="h-4 w-4" /> }}
        microcopy="No credit card required. Free 30-min call."
        asideBelow={
          <div className="flex flex-col gap-4">
          <div>
            <h3 className="text-[20px] font-medium leading-tight tracking-[-0.01em] text-white">
              {service} in {city}
            </h3>
            <p className="mt-2 text-[15px] leading-relaxed" style={{ color: 'var(--rd-on-dark-2)' }}>
              Syntecho delivers {service.toLowerCase()} services for businesses across {city}, {region}, and beyond. Every engagement starts with a free consultation.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-px overflow-hidden rounded-[16px] sm:grid-cols-4" style={{ background: 'var(--rd-line-dark)' }}>
            {[
              { value: '50+', label: 'Projects delivered' },
              { value: '99%', label: 'Client satisfaction' },
              { value: '4–8 mo', label: 'Avg. time to launch' },
              { value: '24/7', label: 'Support coverage' },
            ].map((st) => (
              <div key={st.label} className="flex flex-col gap-1 p-4" style={{ background: 'var(--rd-ink-2)' }}>
                <span className="text-[22px] font-medium leading-none tracking-[-0.02em] text-white">{st.value}</span>
                <span className="text-[12px] leading-tight" style={{ color: 'var(--rd-on-dark-3)' }}>
                  {st.label}
                </span>
              </div>
            ))}
            <Link
              href={`/${serviceSlug}`}
              className="col-span-2 flex items-center justify-between gap-3 p-4 text-[14px] font-medium text-[#a78bfa] transition-colors hover:text-white sm:col-span-4"
              style={{ background: 'var(--rd-ink-2)' }}
            >
              View all {service} services
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          </div>
        }
      />
      <QuoteFormModal isOpen={modalOpen} onClose={() => setModalOpen(false)} />
    </>
  )
}
