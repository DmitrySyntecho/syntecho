import { ShieldCheck } from 'lucide-react'
import { FadeIn } from '@/components/fade-in'

export interface CityHubDifferentiator {
  title: string
  description: string
}

export function CityHubDifferentiators({
  title,
  items,
}: {
  title: string
  items: CityHubDifferentiator[]
}) {
  return (
    <section className="border-t border-border/30 bg-secondary/30 py-20">
      <div className="mx-auto max-w-7xl px-6">
        <FadeIn>
          <span className="text-sm font-medium uppercase tracking-[0.2em] text-primary">Why Syntecho</span>
          <h2 className="mt-4 text-3xl font-bold text-foreground text-balance">{title}</h2>
        </FadeIn>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {items.map((item, index) => (
            <FadeIn key={item.title} delay={index * 50} className="h-full">
              <div className="flex h-full gap-4 rounded-2xl border border-border/40 bg-background/60 p-6">
                <ShieldCheck className="mt-0.5 h-6 w-6 shrink-0 text-primary" />
                <div>
                  <h3 className="font-bold text-foreground">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.description}</p>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  )
}
