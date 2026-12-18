import type { LucideIcon } from 'lucide-react'
import { Section, FeatureGrid } from '@/components/redesign/kit/blocks'

export interface CityHubServiceCard {
  title: string
  description: string
  href?: string
  /** Kept for the page configs; cards now use our icon set picked from the text. */
  icon: LucideIcon
}

export interface CityHubServicesProps {
  title: string
  description: string
  services: CityHubServiceCard[]
}

export function CityHubServices({ title, description, services }: CityHubServicesProps) {
  return (
    <Section tone="white" kicker="Services" title={title} lead={description}>
      <FeatureGrid items={services.map((s) => ({ title: s.title, description: s.description, href: s.href }))} />
    </Section>
  )
}
