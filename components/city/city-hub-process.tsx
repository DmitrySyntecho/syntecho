import { FadeIn } from '@/components/fade-in'

export interface CityHubProcessStep {
  number: string
  title: string
  description: string
}

export function CityHubProcess({
  title,
  description,
  steps,
}: {
  title: string
  description?: string
  steps: CityHubProcessStep[]
}) {
  return (
    <section className="border-t border-border/30 py-20">
      <div className="mx-auto max-w-7xl px-6">
        <FadeIn>
          <span className="text-sm font-medium uppercase tracking-[0.2em] text-primary">How We Work</span>
          <h2 className="mt-4 text-3xl font-bold text-foreground text-balance">{title}</h2>
          {description ? <p className="mt-3 text-lg text-muted-foreground">{description}</p> : null}
        </FadeIn>

        <div className="mt-12 grid gap-6 lg:grid-cols-5">
          {steps.map((step, index) => (
            <FadeIn key={`${step.number}-${step.title}`} delay={index * 60}>
              <div className="h-full rounded-2xl border border-border/50 bg-background/60 p-6">
                <div className="text-xs font-bold tracking-[0.2em] text-primary">{step.number}</div>
                <h3 className="mt-3 text-lg font-bold text-foreground">{step.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{step.description}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  )
}
