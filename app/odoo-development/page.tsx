import type { Metadata } from 'next'
import { HeroWithAnimation } from '@/components/hero-with-animation'
import { RelatedServices, type RelatedItem } from '@/components/related-services'
import { AreasWeServe } from '@/components/areas-we-serve'

export const metadata: Metadata = {
  alternates: {
    canonical: '/odoo-development',
  },
  title: 'Odoo Development Company | Odoo ERP | Syntecho',
  description: 'Syntecho is a trusted Odoo development company offering Odoo ERP development, Odoo integrator services, and custom Odoo software development in the USA.',
  keywords: 'Odoo development, Odoo ERP development, Odoo integrator, Odoo customization, Odoo implementation',
  openGraph: {
    title: 'Odoo Development Company | Odoo ERP Development | Syntecho',
    description: 'Syntecho is a trusted Odoo development company offering Odoo ERP development, Odoo integrator services, and custom Odoo software development in the USA.',
    type: 'website',
  },
}

const relatedServices: RelatedItem[] = [
  { title: 'Odoo Integration', description: 'Syntecho is a trusted Odoo development company offering Odoo ERP development, Odoo integrator services, and custom Odoo software development in the USA.', href: '/odoo-integration/' },
  { title: 'ERP Software Development', description: 'Syntecho is a trusted Odoo development company offering Odoo ERP development, Odoo integrator services, and custom Odoo software development in the USA.', href: '/erp-software-development/' },
  { title: 'Custom Software Development', description: 'Syntecho is a trusted Odoo development company offering Odoo ERP development, Odoo integrator services, and custom Odoo software development in the USA.', href: '/custom-software-development/' },
]

export default function OooDevelopmentPage() {
  return (
    <main>
      <HeroWithAnimation
        title="Odoo Development Company for Seamless Business Operations"
        description="Syntecho develops and customizes Odoo ERP solutions to automate your business processes, integrate systems, and scale operations efficiently."
        bullets={['Custom Odoo module development for any business process', 'Odoo implementation from planning to go-live', 'UI/UX customization and white-label Odoo solutions', 'Integration with external systems via REST and XML-RPC']}
        primaryCTA={{ text: 'Get a Free Consultation', href: '/contact' }}
        secondaryCTA={{ text: 'Learn More', href: '#services' }}
        animationType="code"
      />
      <RelatedServices items={relatedServices} />
      <AreasWeServe />
    </main>
  )
}
