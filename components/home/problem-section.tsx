import { AlertTriangle } from 'lucide-react'
import { FadeIn } from '@/components/fade-in'

const problems = [
  'CRM, billing, and ops data living in disconnected silos',
  'Manual data entry eating hours every week',
  'Leads slipping through the cracks between tools',
  'Repetitive tasks your team shouldn\'t be doing manually',
  'Broken integrations causing costly errors',
  'No visibility into what\'s actually happening across systems',
]

export function ProblemSection() {
  return (
    <section className="section-light relative py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <FadeIn>
            <div>
              <span className="text-sm font-medium uppercase tracking-[0.2em] text-primary">
                The Problem
              </span>
              <h2 className="mt-4 text-3xl font-bold leading-tight md:text-4xl text-balance" style={{ color: 'oklch(0.15 0.02 285)' }}>
                If your tools don&apos;t talk to each other, your business pays the price.
              </h2>
              <p className="mt-4 leading-relaxed" style={{ color: 'oklch(0.4 0.02 285)' }}>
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
                  className="card-light card-light-glow flex items-start gap-3 rounded-xl border p-4"
                  style={{ backgroundColor: 'oklch(1 0 0)', borderColor: 'oklch(0.9 0.01 285)' }}
                >
                  <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-destructive" />
                  <span className="text-sm" style={{ color: 'oklch(0.25 0.02 285)' }}>{problem}</span>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  )
}
