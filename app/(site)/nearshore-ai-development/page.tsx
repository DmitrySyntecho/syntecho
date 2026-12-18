import type { Metadata } from 'next'
import { HeroWithAnimation } from '@/components/hero-with-animation'
import { RelatedServices, type RelatedItem } from '@/components/related-services'
import { AreasWeServe } from '@/components/areas-we-serve'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/nearshore-ai-development',
  },
  title: 'Nearshore AI Development Company in USA | Syntecho',
  description: 'Nearshore AI development for US businesses. We provide skilled AI engineers to build machine learning, NLP & automation solutions at competitive rates.',
  keywords: 'nearshore AI development, nearshore software development, AI development company, software outsourcing',
  openGraph: {
    images: ogImage('Nearshore AI Development Company in USA | Syntecho', '/nearshore-ai-development'),
    title: 'Nearshore AI Development Company in USA | Syntecho',
    description: 'Nearshore AI development for US businesses. We provide skilled AI engineers to build machine learning, NLP & automation solutions at competitive rates.',
    type: 'website',
  },
}

const relatedServices: RelatedItem[] = [
  { title: 'AI Software Development', description: 'We build intelligent AI-powered applications using machine learning, NLP, and automation to solve complex business problems.', href: '/ai-software-development/' },
  { title: 'Offshore Software Development', description: 'Scale your engineering capacity with cost-effective offshore teams delivering high-quality software across time zones.', href: '/offshore-software-development/' },
  { title: 'Custom Software Development', description: 'We design and develop tailor-made software solutions built around your unique workflows, goals, and technical requirements.', href: '/custom-software-development/' },
]

export default function NearshoreAIDevelopmentPage() {
  return (
    <main>
      <HeroWithAnimation
        title="Nearshore AI Software Development Services in USA"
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
