import type { Metadata } from 'next'
import { HeroWithAnimation } from '@/components/hero-with-animation'
import { RelatedServices, type RelatedItem } from '@/components/related-services'
import { AreasWeServe } from '@/components/areas-we-serve'

export const metadata: Metadata = {
  alternates: {
    canonical: '/saas-brand-identity',
  },
  title: 'SaaS Brand Identity Development | UI/UX Design | Syntecho',
  description: 'Syntecho helps SaaS companies build a strong brand identity through UI/UX design, visual systems, and product design services tailored for software products.',
  keywords: 'SaaS brand identity, SaaS branding, SaaS UI/UX design, brand development',
  openGraph: {
    title: 'Who Develops Brand Identity for SaaS Companies | Syntecho',
    description: 'Syntecho helps SaaS companies develop brand identity through expert SaaS brand identity development agencies and UI/UX design services.',
    type: 'website',
  },
}

const relatedServices: RelatedItem[] = [
  { title: 'SaaS Development', description: 'Syntecho helps SaaS companies develop brand identity through expert SaaS brand identity development agencies and UI/UX design services.', href: '/saas-development/' },
  { title: 'Web Development', description: 'Syntecho helps SaaS companies develop brand identity through expert SaaS brand identity development agencies and UI/UX design services.', href: '/web-development/' },
  { title: 'Custom Software Development', description: 'Syntecho helps SaaS companies develop brand identity through expert SaaS brand identity development agencies and UI/UX design services.', href: '/custom-software-development/' },
]

export default function SaasBrandIdentityPage() {
  return (
    <main>
      <HeroWithAnimation
        title="Who Develops Brand Identity for SaaS Companies — A Complete Guide"
        description="Syntecho develops compelling brand identities and intuitive UX/UI designs for SaaS companies, creating differentiation and user trust in competitive markets."
        bullets={[
          'Visual identity systems tailored to SaaS product positioning',
          'UI/UX design that improves onboarding and user retention',
          'Design systems and component libraries for consistent branding',
          'Brand strategy aligned with your growth and target market',
        ]}
        primaryCTA={{ text: 'Get a Free Consultation', href: '/contact' }}
        secondaryCTA={{ text: 'Learn More', href: '#services' }}
        animationType="code"
      />
      <RelatedServices items={relatedServices} />
      <AreasWeServe />
    </main>
  )
}
