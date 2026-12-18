import { Section, FeatureGrid } from '@/components/redesign/kit/blocks'

export interface CityHubDifferentiator {
  title: string
  description: string
}

export function CityHubDifferentiators({ title, items }: { title: string; items: CityHubDifferentiator[] }) {
  return (
    <Section tone="dark" kicker="Why Syntecho" title={title}>
      <FeatureGrid dark cols={items.length === 4 || items.length === 2 ? 2 : 3} items={items.map((d) => ({ title: d.title, description: d.description }))} />
    </Section>
  )
}
