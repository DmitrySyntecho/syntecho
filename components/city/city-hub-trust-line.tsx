import { Reveal } from '@/components/redesign/motion'

export function CityHubTrustLine({ text }: { text: string }) {
  return (
    <section className="rd rd-white border-b py-14" style={{ borderColor: 'var(--rd-line)' }}>
      <div className="rd-container grid gap-8 lg:grid-cols-[auto_1fr] lg:items-center lg:gap-16">
        <Reveal from="left" className="flex items-end gap-3">
          <span className="text-[56px] font-medium leading-none tracking-[-0.04em]">4.9</span>
          <span className="pb-1 text-[14px] leading-tight" style={{ color: 'var(--rd-text-3)' }}>
            client-rated
            <br />
            delivery quality
          </span>
        </Reveal>
        <Reveal from="right">
          <p className="rd-lead" style={{ color: 'var(--rd-text-2)' }}>
            {text}
          </p>
        </Reveal>
      </div>
    </section>
  )
}
