import type { Metadata } from 'next'
import { CheckCircle2, Cog, Database, BarChart3, Zap, Users } from 'lucide-react'
import Link from 'next/link'
import { HeroWithAnimation } from '@/components/hero-with-animation'
import { RelatedServices, type RelatedItem } from '@/components/related-services'
import { AreasWeServe } from '@/components/areas-we-serve'
import { FadeIn } from '@/components/fade-in'
import { ArrowRight } from 'lucide-react'

export const metadata: Metadata = {
  alternates: {
    canonical: '/erp-software-development',
  },
  title: 'ERP Software Development Services in USA | Syntecho',
  description: "Transform your operations with Syntecho's custom ERP solutions in the USA, unifying business workflows to drive efficiency, visibility, and long-term growth.",
  keywords: 'ERP software development, ERP software development company, enterprise resource planning, business software, Odoo implementation, business automation',
  openGraph: {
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

      <section id="services" className="py-20 border-t border-border/30">
        <div className="mx-auto max-w-7xl px-6">
          <FadeIn>
            <span className="text-sm font-medium uppercase tracking-[0.2em] text-primary">
              Services
            </span>
            <h2 className="mt-4 text-3xl font-bold text-foreground text-balance">
              ERP Software Expertise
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
              Why Choose Our ERP Solutions
            </h2>
          </FadeIn>

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {[
              'Experienced ERP implementation team',
              'Customized to your specific business processes',
              'Data migration expertise',
              'User training and change management',
              'Integration with existing systems',
              'Ongoing optimization and support',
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
              Ready to Implement Your ERP?
            </h2>
            <p className="mt-4 text-lg text-muted-foreground max-w-2xl">
              Let's discuss how ERP software can unify and optimize your business operations.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3 text-base font-medium text-primary-foreground transition-all hover:bg-primary/90 hover:shadow-lg hover:shadow-primary/25"
              >
                Start Implementation <ArrowRight className="h-5 w-5" />
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>

      <RelatedServices items={relatedServices} />
      <AreasWeServe
        locations={areasWeServeLocations}
        subtitle="Explore our ERP software development coverage across key U.S. markets"
      />
    </main>
  )
}
