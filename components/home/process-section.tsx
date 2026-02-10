import { FadeIn } from '@/components/fade-in'
import { DecorativeBg } from '@/components/decorative-bg'
import { Search, PenTool, Code, Rocket, Headphones } from 'lucide-react'

const steps = [
  {
    icon: Search,
    number: '01',
    title: 'Discovery',
    description: 'We map your systems, workflows, and pain points to define a clear technical roadmap.',
    color: 'oklch(0.58 0.23 290)',
    bgColor: 'oklch(0.95 0.03 290)',
  },
  {
    icon: PenTool,
    number: '02',
    title: 'Architecture',
    description: 'We design the system architecture, data flows, and integration strategy before writing code.',
    color: 'oklch(0.72 0.15 195)',
    bgColor: 'oklch(0.95 0.03 195)',
  },
  {
    icon: Code,
    number: '03',
    title: 'Build & Integrate',
    description: 'Agile sprints deliver working software with continuous feedback and iteration.',
    color: 'oklch(0.75 0.18 60)',
    bgColor: 'oklch(0.95 0.03 60)',
  },
  {
    icon: Rocket,
    number: '04',
    title: 'Test & Launch',
    description: 'Rigorous QA, security audits, and performance testing before a smooth, monitored launch.',
    color: 'oklch(0.72 0.19 145)',
    bgColor: 'oklch(0.95 0.03 145)',
  },
  {
    icon: Headphones,
    number: '05',
    title: 'Support & Improve',
    description: 'Ongoing monitoring, maintenance, and improvements to keep systems at peak performance.',
    color: 'oklch(0.7 0.19 340)',
    bgColor: 'oklch(0.95 0.03 340)',
  },
]

export function ProcessSection() {
  return (
    <section className="section-light relative py-24">
      <DecorativeBg variant="tasks" opacity={0.35} />
      <div className="relative mx-auto max-w-7xl px-6">
        <FadeIn>
          <div className="text-center">
            <span className="text-sm font-medium uppercase tracking-[0.2em] text-primary">Our Process</span>
            <h2 className="mt-4 text-3xl font-bold md:text-4xl text-balance" style={{ color: 'oklch(0.15 0.02 285)' }}>
              From discovery to delivery and beyond
            </h2>
          </div>
        </FadeIn>

        <div className="relative mt-16">
          {/* Connecting gradient line */}
          <div className="absolute top-7 right-0 left-0 hidden h-px lg:block">
            <div className="h-full w-full bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-5">
            {steps.map((step, index) => (
              <FadeIn key={step.title} delay={index * 100}>
                <div className="relative text-center">
                  <div
                    className="relative z-10 mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl border shadow-lg"
                    style={{ backgroundColor: step.bgColor, borderColor: `${step.color}30`, boxShadow: `0 4px 12px ${step.color}15` }}
                  >
                    <step.icon className="h-6 w-6" style={{ color: step.color }} />
                  </div>
                  <span className="text-xs font-bold tracking-wider" style={{ color: step.color }}>{step.number}</span>
                  <h3 className="mt-1 text-base font-semibold" style={{ color: 'oklch(0.15 0.02 285)' }}>{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed" style={{ color: 'oklch(0.45 0.02 285)' }}>{step.description}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
