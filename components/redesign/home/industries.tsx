import Link from 'next/link'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { Reveal } from '@/components/redesign/motion'

const industries = [
  {
    icon: 'professional',
    title: 'Professional Services',
    text: 'Project management, time tracking, client portals, and proposal-to-invoice workflows for firms that run on systems.',
    href: '/industries/professional-services-software-development',
  },
  {
    icon: 'marketing',
    title: 'Marketing Agencies',
    text: 'Client reporting, campaign automation, CRM pipelines, and multi-platform integrations for agencies at scale.',
    href: '/industries/marketing-agencies-software-development',
  },
  {
    icon: 'healthcare',
    title: 'Healthcare',
    text: 'HIPAA-compliant patient portals, EHR integrations, scheduling automation, and operations dashboards.',
    href: '/industries/healthcare-software-development',
  },
  {
    icon: 'finance',
    title: 'Finance & Lending',
    text: 'Loan origination, compliance workflows, payment automation, and financial reporting dashboards.',
    href: '/industries/finance-lending-operations-software',
  },
  {
    icon: 'construction',
    title: 'Construction & Trades',
    text: 'Job management, estimating, scheduling, dispatch, and field-to-office workflow automation.',
    href: '/industries/construction-trades-software',
  },
  {
    icon: 'events',
    title: 'Events & Operations',
    text: 'Venue management, event scheduling, vendor coordination, and attendee engagement platforms.',
    href: '/industries/events-operations-software',
  },
]

export function RdIndustries() {
  return (
    <section className="rd-paper py-24 md:py-32">
      <div className="rd-container flex flex-col gap-14 md:gap-16">
        <div className="grid gap-6 lg:grid-cols-2 lg:items-end lg:gap-16">
          <Reveal from="left" className="flex flex-col gap-5">
            <span className="rd-kicker">
              <span className="rd-shard" aria-hidden="true" />
              Industries
            </span>
            <h2 className="rd-h2">Built for businesses like yours</h2>
          </Reveal>
          <Reveal from="right" className="flex flex-col items-start gap-5">
            <p className="rd-lead" style={{ color: 'var(--rd-text-2)' }}>
              We bring deep expertise in the industries where operational efficiency and system integration matter most.
            </p>
            <Link href="/industries" className="rd-link">
              See all industries
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {industries.map((it, i) => (
            <Reveal key={it.href} from={i % 3 === 0 ? 'left' : i % 3 === 2 ? 'right' : 'up'} delay={Math.floor(i / 3) * 0.1}>
              <Link href={it.href} className="rd-card rd-card-light group flex h-full gap-5 p-5 sm:p-6">
                <div className="rd-icon h-14 w-14 sm:h-16 sm:w-16">
                  <img src={`/icons/home/${it.icon}.svg`} alt="" width={45} height={45} />
                </div>
                <div className="flex flex-1 flex-col gap-2">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="rd-h3">{it.title}</h3>
                    <ArrowUpRight
                      className="h-5 w-5 flex-none transition-all duration-500 [transition-timing-function:var(--rd-ease)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[color:var(--rd-accent)]"
                      style={{ color: 'var(--rd-text-3)' }}
                    />
                  </div>
                  <p className="rd-body" style={{ color: 'var(--rd-text-2)' }}>
                    {it.text}
                  </p>
                  <span className="mt-auto inline-flex items-center gap-1 text-[14px] font-medium" style={{ color: 'var(--rd-accent)' }}>
                    Learn more <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
