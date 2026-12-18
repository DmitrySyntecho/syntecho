import { CtaBand, CtaLink } from '@/components/redesign/kit/blocks'

/** Closing band shared by every service template (was an inline block in each). */
export function CityFinalCta({ title, description, ctaLabel }: { title: string; description?: string; ctaLabel: string }) {
  return (
    <CtaBand
      title={title}
      text={description}
      action={<CtaLink href="/contact">{ctaLabel}</CtaLink>}
      secondary={{ label: 'View Case Studies', href: '/work' }}
    />
  )
}
