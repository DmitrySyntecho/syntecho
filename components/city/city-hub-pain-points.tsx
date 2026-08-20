import { FadeIn } from '@/components/fade-in'

export interface CityHubPainPoint {
  title: string
  description: string
}

export interface CityHubPainPointsProps {
  title: string
  description: string
  items: CityHubPainPoint[]
  footer: string
}

export function CityHubPainPoints({ title, description, items, footer }: CityHubPainPointsProps) {
  return (
    <section className="border-t border-border/30 py-20">
      <div className="mx-auto max-w-7xl px-6">
        <FadeIn>
          <h2 className="mt-4 text-3xl font-bold text-foreground text-balance">{title}</h2>
          <p className="mt-4 max-w-3xl text-lg leading-relaxed text-muted-foreground">{description}</p>
        </FadeIn>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {items.map((item, index) => (
            <FadeIn key={item.title} delay={index * 50}>
              <div className="h-full rounded-2xl border border-border/50 bg-background/60 p-6">
                <h3 className="text-lg font-bold text-foreground">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{item.description}</p>
              </div>
            </FadeIn>
          ))}
        </div>

        {footer ? (
          <FadeIn delay={200}>
            <p className="mt-10 max-w-4xl text-sm leading-relaxed text-foreground/70">{footer}</p>
          </FadeIn>
        ) : null}
      </div>
    </section>
  )
}
