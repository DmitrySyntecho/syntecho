import { Section, Steps } from '@/components/redesign/kit/blocks'

export interface CityHubProcessStep {
  number?: string
  title: string
  description: string
}

export function CityHubProcess({ title, description, steps }: { title: string; description?: string; steps: CityHubProcessStep[] }) {
  return (
    <Section tone="paper" kicker="How We Work" title={title} lead={description}>
      <Steps dark={false} items={steps.map((s) => ({ title: s.title, description: s.description }))} />
    </Section>
  )
}
