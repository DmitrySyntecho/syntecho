import type { Metadata } from 'next'
import { CheckCircle2, ShieldCheck, Zap, Users, Database, TrendingUp } from 'lucide-react'
import { HeroWithAnimation } from '@/components/hero-with-animation'
import { RelatedServices, type RelatedItem } from '@/components/related-services'
import { AreasWeServe } from '@/components/areas-we-serve'
import { Section, FeatureGrid, Split, CheckList, CtaBand, CtaLink } from '@/components/redesign/kit/blocks'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  title: 'Healthcare Software Development Company in USA | Syntecho',
  description: 'Syntecho specializes in healthcare software development in the USA. Partner with us to enhance patient care and streamline operations effectively.',
  keywords: 'healthcare software development, healthcare software development company, medical software development, EHR development, HIPAA compliance, healthcare IT',
  alternates: {
    canonical: '/healthcare-software-development',
  },
  openGraph: {
    images: ogImage('Healthcare Software Development Company in USA | Syntecho', '/healthcare-software-development'),
    title: 'Healthcare Software Development Company in USA | Syntecho',
    description: 'Syntecho specializes in healthcare software development in the USA. Partner with us to enhance patient care and streamline operations effectively.',
    type: 'website',
    url: 'https://www.syntecho.com/healthcare-software-development',
  },
}

const servicesOffered = [
  {
    icon: ShieldCheck,
    title: 'HIPAA-Compliant Systems',
    description: 'Design and audit software architectures with HIPAA safeguards built in — encrypted data at rest and in transit, access controls, and breach notification workflows.',
  },
  {
    icon: Database,
    title: 'EHR/EMR Development',
    description: 'Build custom electronic health record and electronic medical record systems with structured clinical data, progress notes, and full audit logging.',
  },
  {
    icon: Users,
    title: 'Telemedicine Platforms',
    description: 'Launch HIPAA-compliant video consultation, remote monitoring, and asynchronous messaging platforms for patients and care teams.',
  },
  {
    icon: Zap,
    title: 'Clinical Management',
    description: 'Streamline appointment scheduling, clinical workflows, staff rostering, and billing processes through purpose-built clinical management software.',
  },
  {
    icon: TrendingUp,
    title: 'Healthcare Analytics',
    description: 'Turn clinical and operational data into actionable insights with dashboards covering patient outcomes, readmission rates, and resource utilization.',
  },
  {
    icon: CheckCircle2,
    title: 'Interoperability & Integration',
    description: 'Connect disparate healthcare systems using HL7 FHIR and HL7 v2 standards, enabling seamless data exchange between EHRs, labs, pharmacies, and payers.',
  },
]

const relatedServices: RelatedItem[] = [
  {
    title: 'Custom Software Development',
    description:
      'Bespoke healthcare applications built around your clinical workflows when generic platforms cannot meet your requirements.',
    href: '/custom-software-development/',
  },
  {
    title: 'Data Analytics',
    description:
      'Turn patient and operational data into actionable intelligence with HIPAA-compliant analytics pipelines and dashboards.',
    href: '/data-analytics/',
  },
  {
    title: 'Cloud Migration',
    description:
      'Migrate healthcare workloads to HIPAA-eligible cloud infrastructure with encrypted storage, audit logging, and zero data loss.',
    href: '/cloud-migration/',
  },
]

const areasWeServeLocations = [
  { name: 'Chicago', href: '/healthcare-software-development/chicago' },
  { name: 'Cleveland', href: '/healthcare-software-development/cleveland' },
  { name: 'Dallas', href: '/healthcare-software-development/dallas' },
  { name: 'Houston', href: '/healthcare-software-development/houston' },
  { name: 'New York', href: '/healthcare-software-development/new-york' },
  { name: 'Nashville', href: '/healthcare-software-development/nashville' },
  { name: 'Orlando', href: '/healthcare-software-development/orlando' },
  { name: 'Raleigh', href: '/healthcare-software-development/raleigh' },
  { name: 'Tampa', href: '/healthcare-software-development/tampa' },
  { name: 'West Palm Beach', href: '/healthcare-software-development/west-palm-beach' },
]

export default function HealthcareSoftwareDevPage() {
  return (
    <main>
      <HeroWithAnimation
        title="Healthcare Software Development Company in United States"
        description="Syntecho builds HIPAA-compliant healthcare software that improves patient outcomes. From EHR systems to telemedicine platforms, we deliver secure, scalable solutions for modern healthcare."
        bullets={[
          'HIPAA-compliant architecture with encrypted data at rest and in transit',
          'Custom EHR, patient portal, and scheduling solutions',
          'Telemedicine and remote patient monitoring platforms',
          'HL7 FHIR integrations with existing healthcare systems',
        ]}
        primaryCTA={{ text: 'Get a Quote', href: '/contact' }}
        secondaryCTA={{ text: 'Learn More', href: '#services' }}
        animationType="health"
      />

      <Section id="services" tone="white" kicker="Services" title="Healthcare Software Expertise">
        <FeatureGrid items={servicesOffered.map((sv) => ({ title: sv.title, description: sv.description }))} />
      </Section>

      <Split tone="paper" kicker="Why Syntecho" title="Why Choose Syntecho for Healthcare Software" scene="healthcare">
        <CheckList
          cols={1}
          items={[
            'HIPAA compliance expertise and ongoing audits',
            'Healthcare-specific development experience',
            'Secure data handling and encryption standards',
            'Integration with existing healthcare systems',
            'Regulatory compliance built-in',
            'Patient-centric design approach',
          ]}
        />
      </Split>

      <CtaBand
        title="Ready to Transform Healthcare Delivery?"
        text="Let's build healthcare software that improves patient outcomes and operational efficiency."
        action={<CtaLink href="/contact">Start Your Project</CtaLink>}
      />

      <RelatedServices items={relatedServices} />
      <AreasWeServe
        locations={areasWeServeLocations}
        subtitle="Explore our healthcare software development coverage across key U.S. markets"
      />
    </main>
  )
}
