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
  title: 'Business Software Solutions | ERP Software Development | Syntecho',
  description: 'Syntecho is a leading business software and ERP software development company offering enterprise resource planning solutions and Odoo implementation services.',
  keywords: 'ERP software development, ERP software development company, enterprise resource planning, business software, Odoo implementation, business automation',
  openGraph: {
    title: 'Business Software Solutions | ERP Software Development | Syntecho',
    description: 'ERP and business software solutions for operational excellence. Implementation, customization, and integration.',
    type: 'website',
  },
}

const servicesOffered = [
  {
    icon: Cog,
    title: 'ERP Implementation',
    description: 'Full lifecycle ERP implementation from planning to go-live.',
  },
  {
    icon: Database,
    title: 'Custom ERP Development',
    description: 'Build or customize ERP systems tailored to your operations.',
  },
  {
    icon: Users,
    title: 'Odoo Development & Integration',
    description: 'Odoo ERP customization, implementation, and integration.',
  },
  {
    icon: BarChart3,
    title: 'ERP Reporting & Analytics',
    description: 'Custom dashboards and analytics for business intelligence.',
  },
  {
    icon: Zap,
    title: 'Process Automation',
    description: 'Automate workflows and integrate with your ERP system.',
  },
  {
    icon: CheckCircle2,
    title: 'Data Migration',
    description: 'Seamless migration of historical data to your new ERP.',
  },
]

const relatedServices: RelatedItem[] = [
  {
    title: 'Custom Software Development',
    description: 'Build systems beyond ERP.',
    href: '/custom-software-development/',
  },
  {
    title: 'Business Intelligence',
    description: 'Advanced analytics and reporting.',
    href: '/data-analytics/',
  },
  {
    title: 'API Integration Services',
    description: 'Connect ERP with other business systems.',
    href: '/it-services/',
  },
]

export default function ERPSoftwareDevelopmentPage() {
  return (
    <main>
      <HeroWithAnimation
        title="ERP Software Development Company for Business Operations"
        description="Syntecho implements and customizes ERP systems that unify your operations. From Odoo to custom solutions, we build systems that work exactly how your business works."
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
      <AreasWeServe />
    </main>
  )
}
