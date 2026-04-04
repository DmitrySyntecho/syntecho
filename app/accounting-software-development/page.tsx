import type { Metadata } from 'next'
import { CheckCircle2, BarChart3, DollarSign, FileText, Users, Lock } from 'lucide-react'
import Link from 'next/link'
import { HeroWithAnimation } from '@/components/hero-with-animation'
import { RelatedServices, type RelatedItem } from '@/components/related-services'
import { AreasWeServe } from '@/components/areas-we-serve'
import { FadeIn } from '@/components/fade-in'
import { ArrowRight } from 'lucide-react'

export const metadata: Metadata = {
  alternates: {
    canonical: '/accounting-software-development',
  },
  title: 'Accounting Software Development Company | Syntecho',
  description: 'Syntecho builds custom accounting software development solutions for finance teams, SMBs, and enterprises seeking tailored financial management tools.',
  keywords: 'accounting software development, financial management, bookkeeping software, accounting system',
  openGraph: {
    title: 'Custom Accounting Software Development | Syntecho',
    description: 'Syntecho builds custom accounting software development solutions for finance teams, SMBs, and enterprises seeking tailored financial management tools.',
    type: 'website',
  },
}

const servicesOffered = [
  {
    icon: BarChart3,
    title: 'Financial Management',
    description: 'Syntecho builds custom accounting software development solutions for finance teams, SMBs, and enterprises seeking tailored financial management tools.',
  },
  {
    icon: DollarSign,
    title: 'Invoicing & Billing',
    description: 'Syntecho builds custom accounting software development solutions for finance teams, SMBs, and enterprises seeking tailored financial management tools.',
  },
  {
    icon: FileText,
    title: 'Financial Reporting',
    description: 'Syntecho builds custom accounting software development solutions for finance teams, SMBs, and enterprises seeking tailored financial management tools.',
  },
  {
    icon: Users,
    title: 'Multi-entity Accounting',
    description: 'Syntecho builds custom accounting software development solutions for finance teams, SMBs, and enterprises seeking tailored financial management tools.',
  },
  {
    icon: Lock,
    title: 'Audit & Compliance',
    description: 'Syntecho builds custom accounting software development solutions for finance teams, SMBs, and enterprises seeking tailored financial management tools.',
  },
  {
    icon: CheckCircle2,
    title: 'Integration',
    description: 'Syntecho builds custom accounting software development solutions for finance teams, SMBs, and enterprises seeking tailored financial management tools.',
  },
]

const relatedServices: RelatedItem[] = [
  {
    title: 'Custom Software Development',
    description: 'Syntecho builds custom accounting software development solutions for finance teams, SMBs, and enterprises seeking tailored financial management tools.',
    href: '/custom-software-development/',
  },
  {
    title: 'Data Analytics',
    description: 'Syntecho builds custom accounting software development solutions for finance teams, SMBs, and enterprises seeking tailored financial management tools.',
    href: '/data-analytics/',
  },
  {
    title: 'Cloud Migration',
    description: 'Syntecho builds custom accounting software development solutions for finance teams, SMBs, and enterprises seeking tailored financial management tools.',
    href: '/cloud-migration/',
  },
]

export default function AccountingSoftwarePage() {
  return (
    <main>
      <HeroWithAnimation
        title="Custom Accounting Software Development for Finance Teams & SMBs"
        description="Syntecho builds custom accounting systems for businesses and accountants. From invoicing to reporting, we deliver financial management software that scales."
        bullets={['Custom invoicing, expense tracking, and financial reporting', 'Multi-currency support and automated tax calculations', 'Integration with banks, payment gateways, and payroll systems', 'Audit trails, role-based access, and compliance controls']}
        primaryCTA={{ text: 'Get a Quote', href: '/contact' }}
        secondaryCTA={{ text: 'Learn More', href: '#services' }}
        animationType="data"
      />

      <section id="services" className="py-20 border-t border-border/30">
        <div className="mx-auto max-w-7xl px-6">
          <FadeIn>
            <span className="text-sm font-medium uppercase tracking-[0.2em] text-primary">
              Services
            </span>
            <h2 className="mt-4 text-3xl font-bold text-foreground text-balance">
              Accounting Software Development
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
              Why Choose Our Accounting Software Services
            </h2>
          </FadeIn>

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {[
              'General ledger and financial management',
              'Automated invoicing and collections',
              'Multi-currency and multi-language support',
              'Compliance with accounting standards',
              'Real-time financial reporting',
              'Integration with banking systems',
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
              Ready to Build Your Accounting Platform?
            </h2>
            <p className="mt-4 text-lg text-muted-foreground max-w-2xl">
              Let's develop a financial management system that streamlines accounting operations.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3 text-base font-medium text-primary-foreground transition-all hover:bg-primary/90 hover:shadow-lg hover:shadow-primary/25"
              >
                Start Your Platform <ArrowRight className="h-5 w-5" />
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
