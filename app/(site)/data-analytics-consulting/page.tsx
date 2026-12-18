import type { Metadata } from 'next'
import { HeroWithAnimation } from '@/components/hero-with-animation'
import { RelatedServices, type RelatedItem } from '@/components/related-services'
import { AreasWeServe, type AreaLocation } from '@/components/areas-we-serve'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/data-analytics-consulting',
  },
  title: 'Data Analytics Consulting firm in USA | Syntecho',
  description: "Transform your data into strategic insights with Syntecho's analytics consulting in the USA. We help you make smarter, faster business decisions.",
  keywords: 'data analytics consulting, data analytics services, business intelligence consulting',
  openGraph: {
    images: ogImage('Data Analytics Consulting firm in USA | Syntecho', '/data-analytics-consulting'),
    title: 'Data Analytics Consulting firm in USA | Syntecho',
    description: "Transform your data into strategic insights with Syntecho's analytics consulting in the USA. We help you make smarter, faster business decisions.",
    type: 'website',
  },
}

const relatedServices: RelatedItem[] = [
  { title: 'Data Analytics', description: 'End-to-end analytics engineering covering data warehouses, ETL pipelines, dashboards, and predictive models built on your actual data.', href: '/data-analytics/' },
  { title: 'Custom Software Development', description: 'Bespoke applications built around your exact workflows, integrations, and scale requirements — from MVP to enterprise-grade systems.', href: '/' },
  { title: 'Enterprise Software Development', description: 'Large-scale, high-availability software engineered for complex organizational structures, compliance requirements, and multi-system integration.', href: '/enterprise-software-development/' },
]

const consultingLocations: AreaLocation[] = [
  { name: 'Chicago', href: '/data-analytics-consulting/chicago' },
  { name: 'Cleveland', href: '/data-analytics-consulting/cleveland' },
  { name: 'Dallas', href: '/data-analytics-consulting/dallas' },
  { name: 'Houston', href: '/data-analytics-consulting/houston' },
  { name: 'New York', href: '/data-analytics-consulting/new-york' },
  { name: 'Nashville', href: '/data-analytics-consulting/nashville' },
  { name: 'Orlando', href: '/data-analytics-consulting/orlando' },
  { name: 'Raleigh', href: '/data-analytics-consulting/raleigh' },
  { name: 'Tampa', href: '/data-analytics-consulting/tampa' },
  { name: 'West Palm Beach', href: '/data-analytics-consulting/west-palm-beach' },
]

export default function DataAnalyticsConsultingPage() {
  return (
    <main>
      <HeroWithAnimation
        title="Data Analytics Consulting Company in United States"
        description="Syntecho delivers data analytics consulting that transforms raw data into strategic business intelligence, driving informed decisions and competitive advantage."
        bullets={['Data strategy and roadmap aligned to business goals', 'BI tool selection, implementation, and training', 'Data governance, quality, and pipeline architecture', 'Ongoing analytics consulting and reporting optimization']}
        primaryCTA={{ text: 'Get a Free Consultation', href: '/contact' }}
        secondaryCTA={{ text: 'Learn More', href: '#services' }}
        animationType="code"
      />
      <RelatedServices items={relatedServices} />
      <AreasWeServe locations={consultingLocations} />
    </main>
  )
}
