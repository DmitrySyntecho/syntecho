import Link from 'next/link'
import { ArrowRight, Check } from 'lucide-react'
import { FadeIn } from '@/components/fade-in'
import { DecorativeBgDark } from '@/components/decorative-bg-dark'

const models = [
  {
    title: 'Project Build',
    description: 'A defined scope project with clear deliverables and timeline.',
    features: [
      'Requirements & architecture',
      'Full development & testing',
      'Deployment & handoff',
      'Post-launch support (30 days)',
    ],
    idealFor: 'Businesses with a defined project scope and budget.',
    highlighted: false,
  },
  {
    title: 'Ongoing Support',
    description: 'Continuous development, maintenance, and improvement of your systems.',
    features: [
      'Monthly development hours',
      'Priority bug fixes',
      'Performance monitoring',
      'Security patches & updates',
      'Quarterly roadmap reviews',
    ],
    idealFor: 'Companies needing reliable, ongoing development support.',
    highlighted: true,
  },
  {
    title: 'Dedicated Team',
    description: 'A full development team embedded in your workflow and culture.',
    features: [
      'Dedicated developers',
      'Project manager included',
      'Daily standups & sprint cycles',
      'Scalable team size',
      'Full integration with your tools',
    ],
    idealFor: 'Organizations scaling fast or building complex systems.',
    highlighted: false,
  },
]

export function EngagementSection() {
  return (
    <section className="relative py-24">
      <DecorativeBgDark variant="integrations" opacity={0.5} />
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute bottom-0 left-1/4 h-[400px] w-[400px] rounded-full bg-primary/5 blur-[160px]" />
        <div className="absolute top-0 right-1/4 h-[400px] w-[400px] rounded-full bg-accent/5 blur-[160px]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-6">
        <FadeIn>
          <div className="text-center">
            <span className="text-sm font-medium uppercase tracking-[0.2em] text-primary">Engagement Models</span>
            <h2 className="mt-4 text-3xl font-bold text-foreground md:text-4xl text-balance">
              Flexible ways to work together
            </h2>
            <p className="mx-auto mt-4 max-w-2xl leading-relaxed text-foreground/60">
              Choose the engagement model that fits your needs and budget.
            </p>
          </div>
        </FadeIn>

        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {models.map((model, index) => (
            <FadeIn key={model.title} delay={index * 100}>
              <div
                className={`relative flex h-full flex-col rounded-2xl border p-6 transition-all duration-300 ${
                  model.highlighted
                    ? 'border-primary/50 bg-gradient-to-b from-primary/10 to-card glow-purple'
                    : 'card-glow border-border/50 bg-card'
                }`}
              >
                {model.highlighted && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-primary px-3 py-1 text-xs font-semibold text-primary-foreground">
                    Most Popular
                  </span>
                )}
                <h3 className="text-xl font-bold text-foreground">{model.title}</h3>
                <p className="mt-2 text-sm text-foreground/60">{model.description}</p>

                <ul className="mt-6 flex-1 space-y-3">
                  {model.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2.5">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                      <span className="text-sm text-foreground/80">{feature}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 border-t border-border/50 pt-4">
                  <p className="text-xs text-foreground/50">
                    <span className="font-semibold text-foreground/70">Ideal for:</span> {model.idealFor}
                  </p>
                </div>

                <Link
                  href="/contact"
                  className={`mt-6 flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold transition-all ${
                    model.highlighted
                      ? 'bg-primary text-primary-foreground shadow-lg shadow-primary/25 hover:bg-primary/90'
                      : 'border border-border text-foreground hover:border-primary/50 hover:bg-secondary'
                  }`}
                >
                  Get Started <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  )
}
