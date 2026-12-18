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

/** Some configs put a whole paragraph in `title`; keep the first sentence as the heading, move the rest to the text. */
function splitTitle(title: string, description: string) {
  if (title.length <= 90) return { head: title, body: description }
  const m = title.match(/^(.+?[.!?])\s+(.+)$/)
  if (!m) return { head: title, body: description }
  return { head: m[1], body: description ? `${m[2]} ${description}` : m[2] }
}

export function CityHubPainPoints({ title, description, items, footer }: CityHubPainPointsProps) {
  return (
    <Section tone="paper" kicker="The problem" title={title} lead={description}>
      <div className="grid gap-4 md:grid-cols-2">
        {items.map((item, i) => {
          const { head, body } = splitTitle(item.title, item.description)
          return (
          <Reveal key={item.title} from={i % 2 === 0 ? 'left' : 'right'} delay={Math.floor(i / 2) * 0.08}>
            <div className="rd-card rd-card-light flex h-full gap-5 p-6">
              <span className="mt-1 rd-shard flex-none" style={{ color: 'var(--rd-accent)' }} aria-hidden="true" />
              <div className="flex flex-col gap-2">
                <h3 className="rd-h3">{head}</h3>
                {body ? (
                  <p className="rd-body" style={{ color: 'var(--rd-text-2)' }}>
                    {body}
                  </p>
                ) : null}
              </div>
            </div>
          </Reveal>
          )
        })}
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
