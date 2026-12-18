import { Reveal, DrawLine } from '@/components/redesign/motion'

const steps = [
  { icon: 'discovery', title: 'Discovery', text: 'We map your systems, workflows, and pain points to define a clear technical roadmap.' },
  { icon: 'architecture', title: 'Architecture', text: 'We design the system architecture, data flows, and integration strategy before writing code.' },
  { icon: 'build', title: 'Build & Integrate', text: 'Agile sprints deliver working software with continuous feedback and iteration.' },
  { icon: 'launch', title: 'Test & Launch', text: 'Rigorous QA, security audits, and performance testing before a smooth, monitored launch.' },
  { icon: 'support', title: 'Support & Improve', text: 'Ongoing monitoring, maintenance, and improvements to keep systems at peak performance.' },
]

export function RdProcess() {
  return (
    <section className="rd-dark py-24 md:py-32">
      <div className="rd-container flex flex-col gap-14 md:gap-20">
        <Reveal from="left" className="flex max-w-[720px] flex-col gap-5">
          <span className="rd-kicker">
            <span className="rd-shard" aria-hidden="true" />
            Our Process
          </span>
          <h2 className="rd-h2 text-white">From discovery to delivery and beyond</h2>
        </Reveal>

        <div className="relative">
          {/* desktop rail */}
          <div className="absolute left-0 right-0 top-[36px] hidden h-px lg:block" style={{ background: 'var(--rd-line-dark)' }}>
            <DrawLine className="h-px w-full bg-[color:var(--rd-accent-soft)]" axis="x" />
          </div>
          {/* mobile rail */}
          <div className="absolute bottom-0 left-[35px] top-0 w-px lg:hidden" style={{ background: 'var(--rd-line-dark)' }}>
            <DrawLine className="h-full w-px bg-[color:var(--rd-accent-soft)]" axis="y" />
          </div>

          <Reveal from="up" stagger={0.12} as="ol" className="relative grid gap-10 lg:grid-cols-5 lg:gap-6">
            {steps.map((s, i) => (
              <li key={s.title} data-reveal-item className="flex gap-6 lg:flex-col">
                <div className="rd-icon relative h-[72px] w-[72px]" style={{ boxShadow: '0 0 0 6px var(--rd-ink)' }}>
                  <img src={`/icons/home/${s.icon}.svg`} alt="" width={50} height={50} />
                </div>
                <div className="flex flex-col gap-2 pt-1 lg:pt-0">
                  <span className="font-mono text-[13px]" style={{ color: 'var(--rd-accent-soft)' }}>
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <h3 className="rd-h3 text-white">{s.title}</h3>
                  <p className="rd-body" style={{ color: 'var(--rd-on-dark-2)' }}>
                    {s.text}
                  </p>
                </div>
              </li>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  )
}
