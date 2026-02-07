import { FadeIn } from '@/components/fade-in'
import { Search, PenTool, Code, Rocket, Headphones } from 'lucide-react'

const steps = [
  {
    icon: Search,
    number: '01',
    title: 'Discovery',
    description: 'We map your systems, workflows, and pain points to define a clear technical roadmap.',
  },
  {
    icon: PenTool,
    number: '02',
    title: 'Architecture',
    description: 'We design the system architecture, data flows, and integration strategy before writing code.',
  },
  {
    icon: Code,
    number: '03',
    title: 'Build & Integrate',
    description: 'Agile sprints deliver working software with continuous feedback and iteration.',
  },
  {
    icon: Rocket,
    number: '04',
    title: 'Test & Launch',
    description: 'Rigorous QA, security audits, and performance testing before a smooth, monitored launch.',
  },
  {
    icon: Headphones,
    number: '05',
    title: 'Support & Improve',
    description: 'Ongoing monitoring, maintenance, and improvements to keep systems at peak performance.',
  },
]

export function ProcessSection() {
  return (
    <section className="relative py-24">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute top-1/2 left-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/5 blur-[160px]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-6">
        <FadeIn>
          <div className="text-center">
            <span className="text-sm font-medium uppercase tracking-[0.2em] text-primary">Our Process</span>
            <h2 className="mt-4 text-3xl font-bold text-foreground md:text-4xl text-balance">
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
                  <div className="relative z-10 mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl border border-primary/30 bg-card shadow-lg shadow-primary/5">
                    <step.icon className="h-6 w-6 text-primary" />
                  </div>
                  <span className="text-xs font-bold tracking-wider text-primary">{step.number}</span>
                  <h3 className="mt-1 text-base font-semibold text-foreground">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{step.description}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
