import type { Metadata } from 'next'
import { HeroWithAnimation } from '@/components/hero-with-animation'
import { RelatedServices, type RelatedItem } from '@/components/related-services'
import { AreasWeServe } from '@/components/areas-we-serve'

export const metadata: Metadata = {
  alternates: {
    canonical: '/nearshore-ai-development',
  },
  title: 'Nearshore AI Development Company | Syntecho',
  description: 'Syntecho is a trusted nearshore AI development company offering cost-effective AI and machine learning solutions with US-timezone teams.',
  keywords: 'nearshore AI development, nearshore software development, AI development company, software outsourcing',
  openGraph: {
    title: 'Nearshore AI Development Company | Syntecho',
    description: 'Syntecho is a trusted nearshore AI development company offering cost-effective AI and machine learning solutions with US-timezone teams.',
    type: 'website',
  },
}

const relatedServices: RelatedItem[] = [
  { title: 'AI Software Development', description: 'Custom AI/ML solutions', href: '/ai-software-development/' },
  { title: 'Offshore Software Development', description: 'Outsourcing services', href: '/offshore-software-development/' },
  { title: 'Custom Software Development', description: 'Business software solutions', href: '/custom-software-development/' },
]

export default function NearshoreAIDevelopmentPage() {
  return (
    <main>
      <HeroWithAnimation
        title="Nearshore AI Software Development Company for US Businesses"
        description="Syntecho delivers nearshore AI development with US-based oversight, combining cost efficiency with quality assurance for your AI projects."
        primaryCTA={{ text: 'Get a Free Consultation', href: '/contact' }}
        secondaryCTA={{ text: 'Learn More', href: '#services' }}
        animationType="code"
      />
      <RelatedServices items={relatedServices} />
      <AreasWeServe />
    </main>
  )
}
