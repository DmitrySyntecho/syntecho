import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { FadeIn } from '@/components/fade-in'

export interface CityHubCaseStudiesProps {
  title?: string
  description?: string
  href: string
  ctaLabel?: string
}

export function CityHubCaseStudies({ title, description, href, ctaLabel }: CityHubCaseStudiesProps) {
  const hasCopy = Boolean(title || description)
  const linkLabel = ctaLabel ?? 'View Case Studies'

  return (
    <section className="border-t border-border/30 py-20">
      <div className="mx-auto max-w-7xl px-6">
        <FadeIn className="rounded-2xl border border-border/50 bg-gradient-to-r from-primary/10 to-primary/5 p-10 lg:p-14">
          <div className={`grid gap-8 ${hasCopy ? 'lg:grid-cols-[1.2fr_0.8fr] lg:items-center' : ''}`}>
            {hasCopy ? (
              <div>
                <span className="text-sm font-medium uppercase tracking-[0.2em] text-primary">Case Studies</span>
                {title ? <h2 className="mt-4 text-3xl font-bold text-foreground text-balance">{title}</h2> : null}
                {description ? (
                  <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted-foreground">{description}</p>
                ) : null}
              </div>
            ) : (
              <div>
                <span className="text-sm font-medium uppercase tracking-[0.2em] text-primary">Case Studies</span>
              </div>
            )}
            <div className={`flex flex-col gap-4 sm:flex-row ${hasCopy ? 'lg:justify-end' : ''}`}>
              <Link
                href={href}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-6 py-3 text-base font-medium text-primary-foreground transition-all hover:bg-primary/90 hover:shadow-lg hover:shadow-primary/25"
              >
                {linkLabel}
                <ArrowRight className="h-5 w-5" />
              </Link>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  )
}
