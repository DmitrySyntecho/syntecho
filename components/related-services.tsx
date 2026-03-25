import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { FadeIn } from '@/components/fade-in'

export interface RelatedItem {
  title: string
  description: string
  href: string
  icon?: React.ReactNode
}

interface RelatedServicesProps {
  items: RelatedItem[]
  title?: string
  subtitle?: string
}

export function RelatedServices({
  items,
  title = 'Related Services',
  subtitle = 'Explore more services',
}: RelatedServicesProps) {
  if (!items || items.length === 0) return null

  return (
    <section className="py-20 border-t border-border/30">
      <div className="mx-auto max-w-7xl px-6">
        <FadeIn>
          <span className="text-sm font-medium uppercase tracking-[0.2em] text-primary">
            Related
          </span>
          <h2 className="mt-4 text-3xl font-bold text-foreground text-balance">
            {title}
          </h2>
          {subtitle && (
            <p className="mt-2 text-lg text-muted-foreground">{subtitle}</p>
          )}
        </FadeIn>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item, index) => (
            <FadeIn key={item.href} delay={index * 80}>
              <Link
                href={item.href}
                className="group card-light-glow flex items-start gap-4 rounded-2xl border border-slate-200 bg-white p-8 transition-all h-full hover:border-violet-200 hover:shadow-lg"
              >
                {item.icon && (
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-violet-100 text-violet-600 ring-1 ring-violet-200">
                    {item.icon}
                  </div>
                )}
                <div className="flex-1">
                  <h3 className="font-semibold text-slate-900 group-hover:text-violet-600 transition-colors">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-sm text-slate-600 line-clamp-2">
                    {item.description}
                  </p>
                  <div className="mt-3 flex items-center gap-1.5 text-sm font-semibold text-violet-600 opacity-0 group-hover:opacity-100 transition-opacity">
                    Learn more <ArrowRight className="h-4 w-4" />
                  </div>
                </div>
              </Link>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  )
}
