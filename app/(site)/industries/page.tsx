import Link from 'next/link'
import type { Metadata } from 'next'
import { Briefcase, Megaphone, Stethoscope, DollarSign, HardHat, CalendarCheck, ArrowRight, ArrowUpRight } from 'lucide-react'
import { PageHero } from '@/components/redesign/kit/page-hero'
import { CtaBand, CtaLink, IconTile } from '@/components/redesign/kit/blocks'
import { Reveal } from '@/components/redesign/motion'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  openGraph: {
    title: 'Industry-Specific Software Solutions | Syntecho',
    description: 'Syntecho provides industry-specific software solutions for professional services, marketing agencies, healthcare, finance, construction, events, logistics, real estate, and insurance.',
    url: '/industries',
    siteName: 'Syntecho',
    type: 'website',
    images: ogImage('Industry-Specific Software Solutions | Syntecho', '/industries'),
  },
  alternates: {
    canonical: '/industries',
  },
  title: 'Industry-Specific Software Solutions | Syntecho',
  description: 'Syntecho provides industry-specific software solutions for professional services, marketing agencies, healthcare, finance, construction, events, logistics, real estate, and insurance.',
}

const industries = [
  {
    icon: Briefcase,
    title: 'Professional Services',
    description: 'Project management, time tracking, client portals, and proposal-to-invoice workflows for consulting, accounting, and advisory firms.',
    highlights: ['Client Portals', 'Project Management', 'Time & Billing', 'CRM Automation'],
    href: '/industries/professional-services-software-development',
    color: 'oklch(0.7 0.18 250)',
  },
  {
    icon: Megaphone,
    title: 'Marketing Agencies',
    description: 'Client reporting, campaign automation, multi-platform CRM pipelines, and agency management systems that scale.',
    highlights: ['Client Reporting', 'Campaign Automation', 'CRM Pipelines', 'Resource Planning'],
    href: '/industries/marketing-agencies-software-development',
    color: 'oklch(0.7 0.19 340)',
  },
  {
    icon: Stethoscope,
    title: 'Healthcare',
    description: 'HIPAA-compliant patient portals, EHR integrations, scheduling automation, and non-clinical operations dashboards.',
    highlights: ['Patient Portals', 'EHR Integration', 'Scheduling', 'HIPAA Compliance'],
    href: '/industries/healthcare-software-development',
    color: 'oklch(0.72 0.15 195)',
  },
  {
    icon: DollarSign,
    title: 'Finance & Lending',
    description: 'Loan origination platforms, compliance workflows, payment automation, and financial reporting dashboards.',
    highlights: ['Loan Origination', 'Compliance', 'Payment Automation', 'Reporting'],
    href: '/industries/finance-lending-operations-software',
    color: 'oklch(0.72 0.19 145)',
  },
  {
    icon: HardHat,
    title: 'Construction & Trades',
    description: 'Job management, estimating, scheduling, dispatch, and field-to-office workflow automation for contractors and trades.',
    highlights: ['Job Management', 'Estimating', 'Dispatch', 'Field Automation'],
    href: '/industries/construction-trades-software',
    color: 'oklch(0.75 0.18 60)',
  },
  {
    icon: CalendarCheck,
    title: 'Events & Operations',
    description: 'Venue management, event scheduling, vendor coordination, ticketing, and attendee engagement platforms.',
    highlights: ['Venue Management', 'Scheduling', 'Vendor Portals', 'Ticketing'],
    href: '/industries/events-operations-software',
    color: 'oklch(0.58 0.23 290)',
  },
]

const industryIcons: Record<string, string> = {
  'Professional Services': 'professional',
  'Marketing Agencies': 'marketing',
  Healthcare: 'healthcare',
  'Finance & Lending': 'finance',
  'Construction & Trades': 'construction',
  'Events & Operations': 'events',
}

export default function IndustriesPage() {
  return (
    <>
      <PageHero
        kicker="Industries"
        title="Software Built for Your Industry"
        description="We bring domain knowledge to every engagement — understanding the tools, workflows, and compliance requirements specific to your industry before writing a line of code."
        bullets={[
          'Deep expertise across 10+ industry verticals',
          'Industry-specific compliance and security built in',
          'Pre-vetted integrations for your sector\'s toolstack',
          'Systems designed around how your business actually works',
        ]}
        cta={{ label: 'Discuss Your Industry', href: '/contact' }}
        secondary={{ label: 'Get an Assessment', href: '/tools/ai-readiness-assessment' }}
        asideBelow={
          <dl className="grid grid-cols-2 gap-3">
            {[
              { value: '10+', label: 'Industries Served' },
              { value: '50+', label: 'Projects Delivered' },
              { value: '99%', label: 'Client Retention' },
              { value: 'HIPAA', label: 'Compliance Ready' },
            ].map((s) => (
              <div key={s.label} className="rd-card rd-card-dark flex flex-col gap-1 p-5">
                <dd className="order-1 text-[28px] font-medium leading-none tracking-[-0.03em] text-white">{s.value}</dd>
                <dt className="order-2 text-[14px]" style={{ color: 'var(--rd-on-dark-3)' }}>
                  {s.label}
                </dt>
              </div>
            ))}
          </dl>
        }
      />

      <section className="rd rd-white py-24 md:py-28">
        <div className="rd-container">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {industries.map((industry, index) => (
              <Reveal key={industry.title} from={index % 3 === 0 ? 'left' : index % 3 === 2 ? 'right' : 'up'} delay={Math.floor(index / 3) * 0.08}>
                <Link href={industry.href} className="rd-card rd-card-light group flex h-full flex-col gap-6 p-7">
                  <IconTile icon={industryIcons[industry.title]} size={56} />
                  <div className="flex flex-1 flex-col gap-3">
                    <div className="flex items-start justify-between gap-3">
                      <h2 className="rd-h3 transition-colors duration-500 group-hover:text-[color:var(--rd-accent)]">{industry.title}</h2>
                      <ArrowUpRight className="h-5 w-5 flex-none" style={{ color: 'var(--rd-text-3)' }} />
                    </div>
                    <p className="rd-body flex-1" style={{ color: 'var(--rd-text-2)' }}>
                      {industry.description}
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {industry.highlights.map((h) => (
                      <span
                        key={h}
                        className="rounded-[10px] px-3 py-1.5 text-[13px] font-medium"
                        style={{ background: 'var(--rd-paper)', color: 'var(--rd-text-2)' }}
                      >
                        {h}
                      </span>
                    ))}
                  </div>
                  <span className="flex items-center gap-1.5 text-[14px] font-medium" style={{ color: 'var(--rd-accent)' }}>
                    View solutions <ArrowRight className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-0.5" />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        title="Don't see your industry?"
        text="We work with businesses across many verticals. Get an assessment and we'll show you how we can help."
        action={<CtaLink href="/contact">Book a Call</CtaLink>}
        secondary={{ label: 'Get a Free Assessment', href: '/tools/ai-readiness-assessment' }}
      />
    </>
  )
}
