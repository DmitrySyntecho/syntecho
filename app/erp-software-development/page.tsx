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
  title: 'ERP Software Development Company | Syntecho',
  description: 'Syntecho delivers custom ERP software to streamline operations, integrate workflows, and scale enterprise processes efficiently.',
  keywords: 'ERP software development, ERP software development company, enterprise resource planning, business software, Odoo implementation, business automation',
  openGraph: {
    title: 'ERP Software Development Company | Syntecho',
    description: 'Syntecho delivers custom ERP software to streamline operations, integrate workflows, and scale enterprise processes efficiently.',
    type: 'website',
  },
}

const servicesOffered = [
  {
    icon: Cog,
    title: 'ERP Implementation',
    description: 'Syntecho delivers custom ERP software to streamline operations, integrate workflows, and scale enterprise processes efficiently.',
  },
  {
    icon: Database,
    title: 'Custom ERP Development',
    description: 'Syntecho delivers custom ERP software to streamline operations, integrate workflows, and scale enterprise processes efficiently.',
  },
  {
    icon: Users,
    title: 'Odoo Development & Integration',
    description: 'Syntecho delivers custom ERP software to streamline operations, integrate workflows, and scale enterprise processes efficiently.',
  },
  {
    icon: BarChart3,
    title: 'ERP Reporting & Analytics',
    description: 'Syntecho delivers custom ERP software to streamline operations, integrate workflows, and scale enterprise processes efficiently.',
  },
  {
    icon: Zap,
    title: 'Process Automation',
    description: 'Syntecho delivers custom ERP software to streamline operations, integrate workflows, and scale enterprise processes efficiently.',
  },
  {
    icon: CheckCircle2,
    title: 'Data Migration',
    description: 'Syntecho delivers custom ERP software to streamline operations, integrate workflows, and scale enterprise processes efficiently.',
  },
]

const relatedServices: RelatedItem[] = [
  {
    title: 'Custom Software Development',
    description: 'Syntecho delivers custom ERP software to streamline operations, integrate workflows, and scale enterprise processes efficiently.',
    href: '/custom-software-development/',
  },
  {
    title: 'Business Intelligence',
    description: 'Syntecho delivers custom ERP software to streamline operations, integrate workflows, and scale enterprise processes efficiently.',
    href: '/data-analytics/',
  },
  {
    title: 'API Integration Services',
    description: 'Syntecho delivers custom ERP software to streamline operations, integrate workflows, and scale enterprise processes efficiently.',
    href: '/it-services/',
  },
]

export default function ERPSoftwareDevelopmentPage() {
  return (
    <main>
      <HeroWithAnimation
        title="ERP Software Development Company for Custom Business Systems"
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
      <AreasWeServe />
    </main>
  )
}
