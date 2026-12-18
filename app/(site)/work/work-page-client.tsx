'use client'

import { useState } from 'react'
import { Check } from 'lucide-react'
import { PageHero } from '@/components/redesign/kit/page-hero'
import { CtaBand, CtaLink } from '@/components/redesign/kit/blocks'

const filters = ['All', 'Professional Services', 'Marketing Agencies', 'Healthcare', 'Finance', 'Construction', 'Events']

const projects = [
  {
    title: 'Unified Operations Platform',
    client: 'Mid-Market Consulting Firm',
    industry: 'Professional Services',
    description: 'Custom software development, ERP integrations, and IT consulting for growing businesses.',
    results: ['60% reduction in admin time', '3x faster invoicing', 'Single source of truth for all client data'],
    platforms: ['Odoo', 'Stripe', 'QuickBooks'],
    color: 'oklch(0.7 0.18 250)',
  },
  {
    title: 'Multi-Client Reporting Engine',
    client: 'Digital Marketing Agency',
    industry: 'Marketing Agencies',
    description: 'Custom software development, ERP integrations, and IT consulting for growing businesses.',
    results: ['Saved 15+ hours/week on reporting', 'Real-time campaign visibility', 'Automated budget pacing alerts'],
    platforms: ['HubSpot', 'Google Ads', 'Meta Ads', 'Next.js'],
    color: 'oklch(0.7 0.19 340)',
  },
  {
    title: 'Patient Intake & Scheduling',
    client: 'Multi-Location Healthcare Group',
    industry: 'Healthcare',
    description: 'Custom software development, ERP integrations, and IT consulting for growing businesses.',
    results: ['90% digital intake adoption', '40% fewer no-shows', 'Zero HIPAA incidents'],
    platforms: ['React', 'Node.js', 'AWS (HIPAA)', 'Twilio'],
    color: 'oklch(0.72 0.15 195)',
  },
  {
    title: 'Loan Origination Automation',
    client: 'Fintech Lending Company',
    industry: 'Finance',
    description: 'Custom software development, ERP integrations, and IT consulting for growing businesses.',
    results: ['5x faster application processing', '70% reduction in manual review', 'Real-time compliance tracking'],
    platforms: ['Odoo', 'Stripe', 'Plaid', 'OpenAI'],
    color: 'oklch(0.72 0.19 145)',
  },
  {
    title: 'Field-to-Office Workflow',
    client: 'Regional General Contractor',
    industry: 'Construction',
    description: 'Custom software development, ERP integrations, and IT consulting for growing businesses.',
    results: ['2-day faster invoice turnaround', 'Real-time job profitability', 'Eliminated paper field reports'],
    platforms: ['Odoo', 'QuickBooks', 'React Native'],
    color: 'oklch(0.75 0.18 60)',
  },
  {
    title: 'Venue Management Platform',
    client: 'Event Management Company',
    industry: 'Events',
    description: 'Custom software development, ERP integrations, and IT consulting for growing businesses.',
    results: ['50% fewer scheduling conflicts', 'Automated vendor onboarding', 'Real-time event P&L tracking'],
    platforms: ['Next.js', 'Stripe', 'Twilio', 'PostgreSQL'],
    color: 'oklch(0.58 0.23 290)',
  },
]

export function WorkPageClient() {
  const [activeFilter, setActiveFilter] = useState('All')

  const filtered = activeFilter === 'All'
    ? projects
    : projects.filter((p) => p.industry === activeFilter)

  return (
    <>
      <PageHero
        kicker="Our Work"
        title="Our Work: Proven Software Solutions"
        description="Real projects, real results. See how we've helped companies replace broken systems with connected platforms that drive growth."
      />

      <section className="rd rd-white py-24 md:py-28">
        <div className="rd-container flex flex-col gap-10">
          <div role="tablist" className="flex flex-wrap gap-2">
            {filters.map((filter) => (
              <button
                key={filter}
                type="button"
                role="tab"
                aria-selected={activeFilter === filter}
                onClick={() => setActiveFilter(filter)}
                className="rounded-full px-4 py-2 text-[14px] font-medium transition-all duration-300"
                style={
                  activeFilter === filter
                    ? { background: 'var(--rd-ink)', color: '#fff' }
                    : { background: 'var(--rd-paper)', color: 'var(--rd-text-2)' }
                }
              >
                {filter}
              </button>
            ))}
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {filtered.map((project) => (
              <div key={project.title} className="rd-in rd-card rd-card-light flex h-full flex-col gap-6 p-7 md:p-8">
                <div className="flex flex-col gap-3">
                  <span className="font-mono text-[12px]" style={{ color: 'var(--rd-accent)' }}>
                    {project.industry}
                  </span>
                  <h3 className="rd-h3">{project.title}</h3>
                  <p className="text-[14px]" style={{ color: 'var(--rd-text-3)' }}>
                    {project.client}
                  </p>
                  <p className="rd-body" style={{ color: 'var(--rd-text-2)' }}>
                    {project.description}
                  </p>
                </div>

                <div className="flex flex-1 flex-col">
                  <p className="pb-2 font-mono text-[12px]" style={{ color: 'var(--rd-text-3)' }}>
                    Key Results
                  </p>
                  <ul className="flex flex-col">
                    {project.results.map((result, i) => (
                      <li key={i} className="flex items-start gap-3 border-b py-3 text-[15px] leading-snug" style={{ borderColor: 'var(--rd-line)', color: 'var(--rd-text)' }}>
                        <Check className="mt-0.5 h-4 w-4 flex-none" style={{ color: 'var(--rd-accent)' }} />
                        <span>{result}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-wrap gap-2">
                  {project.platforms.map((p) => (
                    <span key={p} className="rounded-[10px] px-3 py-1.5 text-[13px] font-medium" style={{ background: 'var(--rd-paper)', color: 'var(--rd-text-2)' }}>
                      {p}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        title="Want results like these?"
        text="Get a free assessment and we'll map out what a connected system looks like for your business."
        action={<CtaLink href="/contact">Book a Call</CtaLink>}
        secondary={{ label: 'Get a Free Assessment', href: '/tools/ai-readiness-assessment' }}
      />
    </>
  )
}
