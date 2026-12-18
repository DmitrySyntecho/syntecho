import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { Reveal } from '@/components/redesign/motion'

export interface CityHubCaseStudiesProps {
  title?: string
  description?: string
  href: string
  ctaLabel?: string
}

export function CityHubCaseStudies({ title, description, href, ctaLabel }: CityHubCaseStudiesProps) {
  return (
    <section className="rd rd-paper py-20">
      <div className="rd-container">
        <Reveal from="up">
          <div className="grid items-center gap-8 rounded-[24px] bg-white p-8 md:p-12 lg:grid-cols-[1.3fr_auto]" style={{ boxShadow: '0 0 0 1px var(--rd-line)' }}>
            <div className="flex flex-col gap-4">
              <span className="rd-kicker">
                <span className="rd-shard" aria-hidden="true" />
                Case studies
              </span>
              {title ? <h2 className="rd-h2">{title}</h2> : null}
              {description ? (
                <p className="rd-lead max-w-[640px]" style={{ color: 'var(--rd-text-2)' }}>
                  {description}
                </p>
              ) : null}
            </div>
            <Link href={href} className="rd-btn rd-btn-ink justify-self-start lg:justify-self-end">
              {ctaLabel ?? 'View case studies'}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
