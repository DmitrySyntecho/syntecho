import { Database, GitMerge, Zap, BarChart3 } from 'lucide-react'
import { FadeIn } from '@/components/fade-in'
import { DecorativeBg } from '@/components/decorative-bg'

const systems = [
  {
    icon: Database,
    title: 'Connected Data Infrastructure',
    description: 'CRM, billing, and operations unified into a single source of truth with automated data pipelines.',
    color: 'oklch(0.72 0.15 195)',
  },
  {
    icon: GitMerge,
    title: 'Integrated Business Workflows',
    description: 'Lead-to-cash, onboarding, fulfillment, and support workflows that run end-to-end without manual handoffs.',
    color: 'oklch(0.58 0.23 290)',
  },
  {
    icon: Zap,
    title: 'AI-Powered Automation',
    description: 'Intelligent routing, document processing, and decision automation that eliminate repetitive work.',
    color: 'oklch(0.75 0.18 60)',
  },
  {
    icon: BarChart3,
    title: 'Real-Time Visibility',
    description: 'Dashboards and portals that give your team and customers live access to the data that matters.',
    color: 'oklch(0.72 0.19 145)',
  },
]

export function ProblemSection() {
  return (
    <section className="section-light relative py-24">
      <DecorativeBg variant="integrations" opacity={0.35} />
      <div className="relative mx-auto max-w-7xl px-6">
        <FadeIn>
          <div className="mx-auto max-w-3xl text-center">
            <span className="text-sm font-medium uppercase tracking-[0.2em] text-primary">
              What We Build
            </span>
            <h2 className="mt-4 text-3xl font-bold leading-tight md:text-4xl text-balance" style={{ color: 'oklch(0.15 0.02 285)' }}>
              We build systems, not just software
            </h2>
            <p className="mt-4 leading-relaxed" style={{ color: 'oklch(0.4 0.02 285)' }}>
              Most companies don&apos;t need another app. They need their existing tools connected,
              their workflows automated, and their data flowing in real time.
            </p>
          </div>
        </FadeIn>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {systems.map((system, index) => (
            <FadeIn key={system.title} delay={index * 100}>
              <div className="card-light card-light-glow flex h-full flex-col rounded-2xl border p-6" style={{ backgroundColor: 'oklch(1 0 0)', borderColor: 'oklch(0.9 0.01 285)' }}>
                <div
                  className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl"
                  style={{ backgroundColor: `${system.color.replace(')', ' / 0.12)')}` }}
                >
                  <system.icon className="h-5 w-5" style={{ color: system.color }} />
                </div>
                <h3 className="text-base font-semibold" style={{ color: 'oklch(0.15 0.02 285)' }}>{system.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed" style={{ color: 'oklch(0.4 0.02 285)' }}>{system.description}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  )
}
