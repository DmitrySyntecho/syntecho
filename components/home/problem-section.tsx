import { AlertTriangle } from 'lucide-react'
import { FadeIn } from '@/components/fade-in'

const problems = [
  'Leads not syncing to your CRM',
  'Calls not properly attributed to campaigns',
  'Stripe payments not matching QuickBooks',
  'Broken APIs between core tools',
  'Slow site performance under traffic spikes',
  'Security vulnerabilities and compliance risks',
]

export function ProblemSection() {
  return (
    <section className="relative py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <FadeIn>
            <div>
              <span className="text-sm font-medium uppercase tracking-[0.2em] text-primary">
                The Problem
              </span>
              <h2 className="mt-4 text-3xl font-bold leading-tight text-foreground md:text-4xl text-balance">
                If your tools don&apos;t talk to each other, your business pays the price.
              </h2>
              <p className="mt-4 leading-relaxed text-muted-foreground">
                Disconnected systems create data silos, manual workarounds, and costly errors
                that slow your growth and frustrate your team.
              </p>
            </div>
          </FadeIn>

          <FadeIn delay={150}>
            <div className="space-y-3">
              {problems.map((problem, index) => (
                <div
                  key={index}
                  className="card-glow flex items-start gap-3 rounded-xl border border-border/50 bg-card p-4"
                >
                  <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-destructive" />
                  <span className="text-sm text-foreground/90">{problem}</span>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  )
}
