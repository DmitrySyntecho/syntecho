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

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item, index) => (
            <FadeIn key={item.href} delay={index * 80}>
              <Link
                href={item.href}
                className="group card-glow flex items-start gap-4 rounded-2xl border border-border/50 bg-card p-5 transition-all hover:border-primary/30 h-full"
              >
                {item.icon && (
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 ring-1 ring-primary/20">
                    {item.icon}
                  </div>
                )}
                <div className="flex-1">
                  <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-sm text-muted-foreground line-clamp-2">
                    {item.description}
                  </p>
                  <div className="mt-3 flex items-center gap-1.5 text-sm font-semibold text-primary opacity-0 group-hover:opacity-100 transition-opacity">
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
