import type { Metadata } from 'next'
import { CheckCircle2, Shield, BarChart3, Users, TrendingUp, Zap } from 'lucide-react'
import Link from 'next/link'
import { HeroWithAnimation } from '@/components/hero-with-animation'
import { RelatedServices, type RelatedItem } from '@/components/related-services'
import { AreasWeServe } from '@/components/areas-we-serve'
import { FadeIn } from '@/components/fade-in'
import { ArrowRight } from 'lucide-react'

export const metadata: Metadata = {
  alternates: {
    canonical: '/insurance-software-development',
  },
  title: 'Insurance Software Development Company | Syntecho',
  description: 'Syntecho is a trusted insurance software development company delivering custom insurance software solutions for carriers, brokers, and insurtechs.',
  keywords: 'insurance software development, insurance software development company, insurance platform, policy management, claims management, insurance technology',
  openGraph: {
    title: 'Insurance Software Development Company | Syntecho',
    description: 'Syntecho is a trusted insurance software development company delivering custom insurance software solutions for carriers, brokers, and insurtechs.',
    type: 'website',
  },
}

const servicesOffered = [
  {
    icon: Shield,
    title: 'Policy Management Systems',
    description: 'We build end-to-end policy lifecycle platforms covering quoting, binding, endorsements, and renewals. Custom-tailored for carriers and MGAs to automate workflows and reduce manual processing.',
  },
  {
    icon: BarChart3,
    title: 'Claims Processing',
    description: 'Our claims management systems streamline first notice of loss, adjudication, and settlement workflows. Built-in fraud detection and automation accelerate resolution times and cut operational costs.',
  },
  {
    icon: Zap,
    title: 'Underwriting Platforms',
    description: 'We develop intelligent underwriting tools that automate risk scoring, appetite rules, and pricing models. Configurable rule engines let underwriters move faster while maintaining consistent risk selection.',
  },
  {
    icon: Users,
    title: 'Customer Portals',
    description: 'We create self-service portals that let policyholders view coverage, file claims, make payments, and manage documents. Intuitive UX and real-time data access improve retention and reduce support load.',
  },
  {
    icon: TrendingUp,
    title: 'Insurance Analytics',
    description: 'Our analytics platforms surface loss ratios, combined ratios, and portfolio risk trends in real time. Predictive models help underwriters and executives make data-driven decisions faster.',
  },
  {
    icon: CheckCircle2,
    title: 'Regulatory Compliance',
    description: 'We architect insurance systems with state filing requirements, GDPR, and SOC 2 controls built in from day one. Automated compliance tracking reduces audit burden and minimizes regulatory exposure.',
  },
]

const relatedServices: RelatedItem[] = [
  {
    title: 'Custom Software Development',
    description: 'Bespoke software engineered to your exact business requirements, with scalable architecture and full code ownership.',
    href: '/custom-software-development/',
  },
  {
    title: 'Data Analytics',
    description: 'Turn raw insurance data into actionable insights with dashboards, predictive models, and business intelligence pipelines.',
    href: '/data-analytics/',
  },
  {
    title: 'Cloud Migration',
    description: 'Migrate legacy insurance systems to modern cloud infrastructure with zero data loss and minimal downtime.',
    href: '/cloud-migration/',
  },
]

export default function InsuranceSoftwareDevPage() {
  return (
    <main>
      <HeroWithAnimation
        title="Insurance Software Development Company for Carriers & Insurtechs"
        description="Syntecho builds insurance software that automates operations and improves customer experience. From policies to claims, we deliver secure, compliant solutions for insurers."
        bullets={['Policy management, quoting, and underwriting platforms', 'Claims processing automation with fraud detection', 'Agent portals and customer self-service applications', 'Regulatory compliance and data security built-in']}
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
              Insurance Software Expertise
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
              Why Choose Syntecho for Insurance Software
            </h2>
          </FadeIn>

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {[
              'Insurance industry and compliance expertise',
              'Enterprise-grade security and data protection',
              'Proven claims and policy management platforms',
              'Scalable solutions for high-volume operations',
              'Integration with existing insurance systems',
              'Advanced analytics and reporting capabilities',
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
              Ready to Transform Insurance Operations?
            </h2>
            <p className="mt-4 text-lg text-muted-foreground max-w-2xl">
              Let's build insurance software that improves efficiency and customer experience.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3 text-base font-medium text-primary-foreground transition-all hover:bg-primary/90 hover:shadow-lg hover:shadow-primary/25"
              >
                Start Your Insurance Platform <ArrowRight className="h-5 w-5" />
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
