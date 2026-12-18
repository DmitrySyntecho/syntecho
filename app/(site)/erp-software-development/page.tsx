import type { Metadata } from 'next'
import { CheckCircle2, Cog, Database, BarChart3, Zap, Users } from 'lucide-react'
import { HeroWithAnimation } from '@/components/hero-with-animation'
import { RelatedServices, type RelatedItem } from '@/components/related-services'
import { AreasWeServe } from '@/components/areas-we-serve'
import { Section, FeatureGrid, Split, CheckList, CtaBand, CtaLink } from '@/components/redesign/kit/blocks'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/erp-software-development',
  },
  title: 'ERP Software Development Services in USA | Syntecho',
  description: "Transform your operations with Syntecho's custom ERP solutions in the USA, unifying business workflows to drive efficiency, visibility, and long-term growth.",
  keywords: 'ERP software development, ERP software development company, enterprise resource planning, business software, Odoo implementation, business automation',
  openGraph: {
    images: ogImage('ERP Software Development Services in USA | Syntecho', '/erp-software-development'),
    title: 'ERP Software Development Services in USA | Syntecho',
    description: "Transform your operations with Syntecho's custom ERP solutions in the USA, unifying business workflows to drive efficiency, visibility, and long-term growth.",
    type: 'website',
  },
}

const servicesOffered = [
  {
    icon: Cog,
    title: 'ERP Implementation',
    description: 'End-to-end ERP deployment for Odoo, NetSuite, and SAP — from initial scoping through data migration, configuration, training, and go-live.',
  },
  {
    icon: Database,
    title: 'Custom ERP Development',
    description: 'Build a bespoke ERP system from scratch when off-the-shelf platforms don\'t fit your operations. Full ownership, no licensing fees.',
  },
  {
    icon: Users,
    title: 'Odoo Development & Integration',
    description: 'Custom Odoo module development, third-party integrations, and platform upgrades to extend your Odoo environment beyond the standard feature set.',
  },
  {
    icon: BarChart3,
    title: 'ERP Reporting & Analytics',
    description: 'Build real-time dashboards and custom reports that surface KPIs across finance, inventory, operations, and sales in one unified view.',
  },
  {
    icon: Zap,
    title: 'Process Automation',
    description: 'Automate order processing, approvals, notifications, and data sync across your ERP and connected systems — eliminating manual handoffs.',
  },
  {
    icon: CheckCircle2,
    title: 'Data Migration',
    description: 'Extract, clean, transform, and load data from legacy systems with full validation and rollback plans to ensure zero data loss.',
  },
]

const relatedServices: RelatedItem[] = [
  {
    title: 'Custom Software Development',
    description: 'Purpose-built software for business operations when standard platforms fall short.',
    href: '/',
  },
  {
    title: 'Business Intelligence',
    description: 'Turn ERP and operational data into dashboards, reports, and strategic insights.',
    href: '/data-analytics/',
  },
  {
    title: 'API Integration Services',
    description: 'Connect your ERP to CRM, billing, e-commerce, and third-party platforms via API.',
    href: '/it-services/',
  },
]

const areasWeServeLocations = [
  { name: 'Chicago', href: '/erp-software-development/chicago' },
  { name: 'Cleveland', href: '/erp-software-development/cleveland' },
  { name: 'Dallas', href: '/erp-software-development/dallas' },
  { name: 'Houston', href: '/erp-software-development/houston' },
  { name: 'New York', href: '/erp-software-development/new-york' },
  { name: 'Nashville', href: '/erp-software-development/nashville' },
  { name: 'Orlando', href: '/erp-software-development/orlando' },
  { name: 'Raleigh', href: '/erp-software-development/raleigh' },
  { name: 'Tampa', href: '/erp-software-development/tampa' },
  { name: 'West Palm Beach', href: '/erp-software-development/west-palm-beach' },
]

export default function ERPSoftwareDevelopmentPage() {
  return (
    <main>
      <HeroWithAnimation
        title="Business Software Solutions & Custom ERP Systems in United States"
        description="Syntecho implements and customizes ERP systems that unify your operations. From Odoo to custom solutions, we build systems that work exactly how your business works."
        bullets={[
          'Full Odoo implementation and custom module development',
          'Seamless data migration from legacy ERP systems',
          'Integration with CRM, billing, and operations platforms',
          'Staff training and post-launch optimization support',
        ]}
        primaryCTA={{ text: 'Get a Quote', href: '/contact' }}
        secondaryCTA={{ text: 'Learn About Odoo', href: '#services' }}
        animationType="erp"
      />

      <Section id="services" tone="white" kicker="Services" title="ERP Software Expertise">
        <FeatureGrid items={servicesOffered.map((service) => ({ title: service.title, description: service.description }))} />
      </Section>

      <Split tone="paper" title="Why Choose Our ERP Solutions" scene="erp">
        <CheckList
          cols={1}
          items={[
            'Experienced ERP implementation team',
            'Customized to your specific business processes',
            'Data migration expertise',
            'User training and change management',
            'Integration with existing systems',
            'Ongoing optimization and support',
          ]}
        />
      </Split>

      <CtaBand
        title="Ready to Implement Your ERP?"
        text={<>Let's discuss how ERP software can unify and optimize your business operations.</>}
        action={<CtaLink href="/contact">Start Implementation</CtaLink>}
      />

      <RelatedServices items={relatedServices} />
      <AreasWeServe
        locations={areasWeServeLocations}
        subtitle="Explore our ERP software development coverage across key U.S. markets"
      />
    </main>
  )
}
