import { Reveal } from '@/components/redesign/motion'

const symptoms = [
  'Your data is spread across multiple tools',
  'Your team is doing manual work that should be automated',
  'Your reports are delayed, inaccurate, or incomplete',
  "Your sales and operations don't connect",
  "You're scaling… but your systems aren't",
]

const fixes = [
  {
    icon: 'data-infra',
    title: 'Connected Data Infrastructure',
    text: 'CRM, billing, and operations unified into a single source of truth with automated data pipelines.',
  },
  {
    icon: 'workflows',
    title: 'Integrated Business Workflows',
    text: 'Lead-to-cash, onboarding, fulfillment, and support workflows that run end-to-end without manual handoffs.',
  },
  {
    icon: 'automation',
    title: 'AI-Powered Automation',
    text: 'Intelligent routing, document processing, and decision automation that eliminate repetitive work.',
  },
  {
    icon: 'visibility',
    title: 'Real-Time Visibility',
    text: 'Dashboards and portals that give your team and customers live access to the data that matters.',
  },
]

export function RdProblem() {
  return (
    <section className="rd-paper py-24 md:py-32">
      <div className="rd-container grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <Reveal from="left" className="flex flex-col gap-6 lg:sticky lg:top-32 lg:self-start">
          <span className="rd-kicker">
            <span className="rd-shard" aria-hidden="true" />
            What We Build
          </span>
          <h2 className="rd-h2">Your Business Is Running on Broken Systems</h2>
          <p className="rd-lead" style={{ color: 'var(--rd-text-2)' }}>
            If you&apos;re like most companies we work with:
          </p>
          <ul className="flex flex-col border-t" style={{ borderColor: 'var(--rd-line)' }}>
            {symptoms.map((s) => (
              <li
                key={s}
                className="flex items-center gap-4 border-b py-4 text-[16px] leading-snug"
                style={{ borderColor: 'var(--rd-line)', color: 'var(--rd-text)' }}
              >
                <span className="rd-shard" style={{ color: 'var(--rd-accent)' }} aria-hidden="true" />
                {s}
              </li>
            ))}
          </ul>
          <p className="rd-body" style={{ color: 'var(--rd-text-2)' }}>
            This creates bottlenecks, missed opportunities, and constant operational friction.
          </p>
        </Reveal>

        <Reveal from="right" stagger={0.12} className="grid gap-4 sm:grid-cols-2">
          {fixes.map((f) => (
            <article key={f.title} data-reveal-item className="rd-card rd-card-light flex flex-row items-start gap-5 p-5 sm:flex-col sm:gap-6 sm:p-6 md:p-7">
              <div className="rd-icon h-14 w-14 sm:h-16 sm:w-16">
                <img src={`/icons/home/${f.icon}.svg`} alt="" width={45} height={45} />
              </div>
              <div className="flex flex-col gap-3">
                <h3 className="rd-h3">{f.title}</h3>
                <p className="rd-body" style={{ color: 'var(--rd-text-2)' }}>
                  {f.text}
                </p>
              </div>
            </article>
          ))}
        </Reveal>
      </div>
    </section>
  )
}
