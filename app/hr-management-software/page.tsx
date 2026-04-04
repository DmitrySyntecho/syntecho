import type { Metadata } from 'next'
import { CheckCircle2, Users, Calendar, DollarSign, BarChart3, Zap } from 'lucide-react'
import Link from 'next/link'
import { HeroWithAnimation } from '@/components/hero-with-animation'
import { RelatedServices, type RelatedItem } from '@/components/related-services'
import { AreasWeServe } from '@/components/areas-we-serve'
import { FadeIn } from '@/components/fade-in'
import { ArrowRight } from 'lucide-react'

export const metadata: Metadata = {
  alternates: {
    canonical: '/hr-management-software',
  },
  title: 'HR Management Software Development | Syntecho',
  description: 'Syntecho builds custom HRMS solutions to automate HR workflows, payroll, and employee lifecycle management for businesses.',
  keywords: 'HR management software, HRIS, payroll system, employee management, human resources platform',
  openGraph: {
    title: 'HR Management Software Development | Syntecho',
    description: 'Syntecho builds custom HRMS solutions to automate HR workflows, payroll, and employee lifecycle management for businesses.',
    type: 'website',
  },
}

const servicesOffered = [
  {
    icon: Users,
    title: 'Employee Management',
    description: 'Syntecho builds custom HRMS solutions to automate HR workflows, payroll, and employee lifecycle management for businesses.',
  },
  {
    icon: Calendar,
    title: 'Time & Attendance',
    description: 'Syntecho builds custom HRMS solutions to automate HR workflows, payroll, and employee lifecycle management for businesses.',
  },
  {
    icon: DollarSign,
    title: 'Payroll Processing',
    description: 'Syntecho builds custom HRMS solutions to automate HR workflows, payroll, and employee lifecycle management for businesses.',
  },
  {
    icon: Zap,
    title: 'Benefits Administration',
    description: 'Syntecho builds custom HRMS solutions to automate HR workflows, payroll, and employee lifecycle management for businesses.',
  },
  {
    icon: BarChart3,
    title: 'HR Analytics',
    description: 'Syntecho builds custom HRMS solutions to automate HR workflows, payroll, and employee lifecycle management for businesses.',
  },
  {
    icon: CheckCircle2,
    title: 'Compliance',
    description: 'Syntecho builds custom HRMS solutions to automate HR workflows, payroll, and employee lifecycle management for businesses.',
  },
]

const relatedServices: RelatedItem[] = [
  {
    title: 'Custom Software Development',
    description: 'Syntecho builds custom HRMS solutions to automate HR workflows, payroll, and employee lifecycle management for businesses.',
    href: '/custom-software-development/',
  },
  {
    title: 'Data Analytics',
    description: 'Syntecho builds custom HRMS solutions to automate HR workflows, payroll, and employee lifecycle management for businesses.',
    href: '/data-analytics/',
  },
  {
    title: 'Cloud Migration',
    description: 'Syntecho builds custom HRMS solutions to automate HR workflows, payroll, and employee lifecycle management for businesses.',
    href: '/cloud-migration/',
  },
]

export default function HRSoftwarePage() {
  return (
    <main>
      <HeroWithAnimation
        title="Human Resource Management System Software for Automated Workforce Operations"
        description="Syntecho builds HRIS platforms for human resources. From payroll to benefits, we deliver HR software that streamlines operations and improves compliance."
        bullets={['Employee records, onboarding, and offboarding automation', 'Time tracking, PTO management, and payroll integrations', 'Performance reviews, goals, and 360-degree feedback tools', 'Self-service portals that reduce HR admin workload']}
        primaryCTA={{ text: 'Get a Quote', href: '/contact' }}
        secondaryCTA={{ text: 'Learn More', href: '#services' }}
        animationType="system"
      />

      <section id="services" className="py-20 border-t border-border/30">
        <div className="mx-auto max-w-7xl px-6">
          <FadeIn>
            <span className="text-sm font-medium uppercase tracking-[0.2em] text-primary">
              Services
            </span>
            <h2 className="mt-4 text-3xl font-bold text-foreground text-balance">
              HR Software Development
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
              Why Choose Our HR Software Services
            </h2>
          </FadeIn>

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {[
              'Comprehensive employee information system',
              'Automated payroll and tax calculations',
              'Self-service employee portals',
              'Performance management tools',
              'Compliance with labor regulations',
              'Integration with accounting systems',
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
              Ready to Build Your HR Platform?
            </h2>
            <p className="mt-4 text-lg text-muted-foreground max-w-2xl">
              Let's develop an HR management system that optimizes employee operations and compliance.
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
