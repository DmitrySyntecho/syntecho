import { Reveal } from '@/components/redesign/motion'
import { Section } from '@/components/redesign/kit/blocks'

export interface CityHubPainPoint {
  title: string
  description: string
}

export interface CityHubPainPointsProps {
  title: string
  description: string
  items: CityHubPainPoint[]
  footer: string
}

export function CityHubPainPoints({ title, description, items, footer }: CityHubPainPointsProps) {
  return (
    <Section tone="paper" kicker="The problem" title={title} lead={description}>
      <div className="grid gap-4 md:grid-cols-2">
        {items.map((item, i) => (
          <Reveal key={item.title} from={i % 2 === 0 ? 'left' : 'right'} delay={Math.floor(i / 2) * 0.08}>
            <div className="rd-card rd-card-light flex h-full gap-5 p-6">
              <span className="mt-1 rd-shard flex-none" style={{ color: 'var(--rd-accent)' }} aria-hidden="true" />
              <div className="flex flex-col gap-2">
                <h3 className="rd-h3">{item.title}</h3>
                <p className="rd-body" style={{ color: 'var(--rd-text-2)' }}>
                  {item.description}
                </p>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
      {footer ? (
        <Reveal from="up">
          <p className="max-w-[820px] text-[16px] leading-relaxed" style={{ color: 'var(--rd-text-2)' }}>
            {footer}
          </p>
        </Reveal>
      ) : null}
    </Section>
  )
}
