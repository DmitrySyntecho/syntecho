import type { Metadata } from 'next'
import { HeroWithAnimation } from '@/components/hero-with-animation'
import { RelatedServices, type RelatedItem } from '@/components/related-services'
import { AreasWeServe } from '@/components/areas-we-serve'

export const metadata: Metadata = {
  alternates: {
    canonical: '/data-analytics-consulting',
  },
  title: 'Data Analytics Consulting Company | Syntecho',
  description: 'Syntecho is a trusted data analytics consulting company offering expert data analytics services and IBM-level professional analytics consulting.',
  keywords: 'data analytics consulting, data analytics services, business intelligence consulting',
  openGraph: {
    title: 'Data Analytics Consulting Company | Syntecho',
    description: 'Syntecho is a trusted data analytics consulting company offering expert data analytics services and IBM-level professional analytics consulting.',
    type: 'website',
  },
}

const relatedServices: RelatedItem[] = [
  { title: 'Data Analytics', description: 'Syntecho is a trusted data analytics consulting company offering expert data analytics services and IBM-level professional analytics consulting.', href: '/data-analytics/' },
  { title: 'Custom Software Development', description: 'Syntecho is a trusted data analytics consulting company offering expert data analytics services and IBM-level professional analytics consulting.', href: '/custom-software-development/' },
  { title: 'Enterprise Software Development', description: 'Syntecho is a trusted data analytics consulting company offering expert data analytics services and IBM-level professional analytics consulting.', href: '/enterprise-software-development/' },
]

export default function DataAnalyticsConsultingPage() {
  return (
    <main>
      <HeroWithAnimation
        title="Data Analytics Consulting Company for Actionable Business Insights"
        description="Syntecho delivers data analytics consulting that transforms raw data into strategic business intelligence, driving informed decisions and competitive advantage."
        bullets={['Data strategy and roadmap aligned to business goals', 'BI tool selection, implementation, and training', 'Data governance, quality, and pipeline architecture', 'Ongoing analytics consulting and reporting optimization']}
        primaryCTA={{ text: 'Get a Free Consultation', href: '/contact' }}
        secondaryCTA={{ text: 'Learn More', href: '#services' }}
        animationType="code"
      />
      <RelatedServices items={relatedServices} />
      <AreasWeServe />
    </main>
  )
}
