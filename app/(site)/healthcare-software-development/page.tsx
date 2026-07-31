import type { Metadata } from 'next'
import { CheckCircle2, ShieldCheck, Zap, Users, Database, TrendingUp } from 'lucide-react'
import Link from 'next/link'
import { HeroWithAnimation } from '@/components/hero-with-animation'
import { RelatedServices, type RelatedItem } from '@/components/related-services'
import { AreasWeServe } from '@/components/areas-we-serve'
import { FadeIn } from '@/components/fade-in'
import { ArrowRight } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Healthcare Software Development Company in USA | Syntecho',
  description: 'Syntecho specializes in healthcare software development in the USA. Partner with us to enhance patient care and streamline operations effectively.',
  keywords: 'healthcare software development, healthcare software development company, medical software development, EHR development, HIPAA compliance, healthcare IT',
  alternates: {
    canonical: '/healthcare-software-development',
  },
  openGraph: {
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

      <section id="services" className="py-20 border-t border-border/30">
        <div className="mx-auto max-w-7xl px-6">
          <FadeIn>
            <span className="text-sm font-medium uppercase tracking-[0.2em] text-primary">
              Services
            </span>
            <h2 className="mt-4 text-3xl font-bold text-foreground text-balance">
              Healthcare Software Expertise
            </h2>
          </FadeIn>

          <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {servicesOffered.map((service, idx) => {
              const Icon = service.icon
              return (
                <FadeIn key={idx} delay={idx * 0.05}>
                  <div className="rounded-xl border border-border/50 bg-background/50 p-6 h-full hover:border-primary/50 hover:bg-primary/5 transition-all">
                    <Icon className="h-10 w-10 text-primary mb-4" />
                    <h3 className="text-lg font-bold text-foreground mb-2">{service.title}</h3>
                    <p className="text-muted-foreground">{service.description}</p>
                  </div>
                </FadeIn>
              )
            })}
          </div>
        </div>
      </section>

      <section className="py-20 border-t border-border/30 bg-secondary/30">
        <div className="mx-auto max-w-7xl px-6">
          <FadeIn>
            <h2 className="text-3xl font-bold text-foreground text-balance">
              Why Choose Syntecho for Healthcare Software
            </h2>
          </FadeIn>

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {[
              'HIPAA compliance expertise and ongoing audits',
              'Healthcare-specific development experience',
              'Secure data handling and encryption standards',
              'Integration with existing healthcare systems',
              'Regulatory compliance built-in',
              'Patient-centric design approach',
            ].map((benefit, idx) => (
              <FadeIn key={idx} delay={idx * 0.05}>
                <div className="flex gap-4">
                  <CheckCircle2 className="h-6 w-6 text-primary shrink-0 mt-0.5" />
                  <p className="text-lg text-foreground">{benefit}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 border-t border-border/30">
        <div className="mx-auto max-w-7xl px-6">
          <FadeIn className="rounded-xl border border-border/50 bg-gradient-to-r from-primary/10 to-primary/5 p-12 md:p-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground text-balance">
              Ready to Transform Healthcare Delivery?
            </h2>
            <p className="mt-4 text-lg text-muted-foreground max-w-2xl">
              Let's build healthcare software that improves patient outcomes and operational efficiency.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3 text-base font-medium text-primary-foreground transition-all hover:bg-primary/90 hover:shadow-lg hover:shadow-primary/25"
              >
                Start Your Project <ArrowRight className="h-5 w-5" />
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>

      <RelatedServices items={relatedServices} />
      <AreasWeServe
        locations={areasWeServeLocations}
        subtitle="Explore our healthcare software development coverage across key U.S. markets"
      />
    </main>
  )
}
