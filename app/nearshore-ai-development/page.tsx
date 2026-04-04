import type { Metadata } from 'next'
import { HeroWithAnimation } from '@/components/hero-with-animation'
import { RelatedServices, type RelatedItem } from '@/components/related-services'
import { AreasWeServe } from '@/components/areas-we-serve'

export const metadata: Metadata = {
  alternates: {
    canonical: '/nearshore-ai-development',
  },
  title: 'Nearshore AI Development Company | Syntecho',
  description: 'Syntecho is a nearshore AI-powered software development company offering front-end, back-end, and AI development services.',
  keywords: 'nearshore AI development, nearshore software development, AI development company, software outsourcing',
  openGraph: {
    title: 'Nearshore AI Software Development Company | Syntecho',
    description: 'Syntecho is a nearshore AI-powered software development company offering front-end, back-end, and AI development services.',
    type: 'website',
  },
}

const relatedServices: RelatedItem[] = [
  { title: 'AI Software Development', description: 'Syntecho is a nearshore AI-powered software development company offering front-end, back-end, and AI development services.', href: '/ai-software-development/' },
  { title: 'Offshore Software Development', description: 'Syntecho is a nearshore AI-powered software development company offering front-end, back-end, and AI development services.', href: '/offshore-software-development/' },
  { title: 'Custom Software Development', description: 'Syntecho is a nearshore AI-powered software development company offering front-end, back-end, and AI development services.', href: '/custom-software-development/' },
]

export default function NearshoreAIDevelopmentPage() {
  return (
    <main>
      <HeroWithAnimation
        title="Nearshore AI Software Development Company for US Businesses"
        description="Syntecho delivers nearshore AI development with US-based oversight, combining cost efficiency with quality assurance for your AI projects."
        bullets={['Top AI engineers available in your timezone', 'Dedicated team model with full-time commitment', 'English-fluent teams with strong technical expertise', 'Cost-effective rates without sacrificing quality']}
        primaryCTA={{ text: 'Get a Free Consultation', href: '/contact' }}
        secondaryCTA={{ text: 'Learn More', href: '#services' }}
        animationType="code"
      />
      <RelatedServices items={relatedServices} />
      <AreasWeServe />
    </main>
  )
}
