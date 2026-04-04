import type { Metadata } from 'next'
import { CheckCircle2, Globe, Users, DollarSign, TrendingUp, Zap } from 'lucide-react'
import Link from 'next/link'
import { HeroWithAnimation } from '@/components/hero-with-animation'
import { RelatedServices, type RelatedItem } from '@/components/related-services'
import { AreasWeServe } from '@/components/areas-we-serve'
import { FadeIn } from '@/components/fade-in'
import { ArrowRight } from 'lucide-react'

export const metadata: Metadata = {
  alternates: {
    canonical: '/offshore-software-development',
  },
  title: 'Offshore Software Development Company | Syntecho',
  description: 'Syntecho is a trusted offshore software development company offering cost-effective outsourcing with dedicated teams for startups and enterprises.',
  keywords: 'offshore software development, software outsourcing, offshore software development company, nearshore development, software development outsourcing, offshore developers',
  openGraph: {
    title: 'Offshore Software Development Company | Syntecho',
    description: 'Syntecho is a trusted offshore software development company offering cost-effective outsourcing with dedicated teams for startups and enterprises.',
    type: 'website',
  },
}

const servicesOffered = [
  {
    icon: Users,
    title: 'Dedicated Development Teams',
    description: 'Syntecho is a trusted offshore software development company offering cost-effective outsourcing with dedicated teams for startups and enterprises.',
  },
  {
    icon: Globe,
    title: 'Global Talent Access',
    description: 'Syntecho is a trusted offshore software development company offering cost-effective outsourcing with dedicated teams for startups and enterprises.',
  },
  {
    icon: DollarSign,
    title: 'Cost Optimization',
    description: 'Syntecho is a trusted offshore software development company offering cost-effective outsourcing with dedicated teams for startups and enterprises.',
  },
  {
    icon: TrendingUp,
    title: 'Scalable Teams',
    description: 'Syntecho is a trusted offshore software development company offering cost-effective outsourcing with dedicated teams for startups and enterprises.',
  },
  {
    icon: Zap,
    title: 'Project-Based Development',
    description: 'Syntecho is a trusted offshore software development company offering cost-effective outsourcing with dedicated teams for startups and enterprises.',
  },
  {
    icon: CheckCircle2,
    title: 'Quality Assurance',
    description: 'Syntecho is a trusted offshore software development company offering cost-effective outsourcing with dedicated teams for startups and enterprises.',
  },
]

const relatedServices: RelatedItem[] = [
  {
    title: 'Custom Software Development',
    description: 'Syntecho is a trusted offshore software development company offering cost-effective outsourcing with dedicated teams for startups and enterprises.',
    href: '/custom-software-development/',
  },
  {
    title: 'IT Services',
    description: 'Syntecho is a trusted offshore software development company offering cost-effective outsourcing with dedicated teams for startups and enterprises.',
    href: '/it-services/',
  },
  {
    title: 'IT Consulting',
    description: 'Syntecho is a trusted offshore software development company offering cost-effective outsourcing with dedicated teams for startups and enterprises.',
    href: '/it-consulting/',
  },
]

export default function OffshoreSoftwareDevelopmentPage() {
  return (
    <main>
      <HeroWithAnimation
        title="Offshore Software Development Company with Onshore Quality"
        description="Syntecho provides offshore software development with the quality and oversight of an onshore team. Cost-effective access to global talent without compromising on excellence."
        bullets={['Experienced offshore engineers with proven delivery track record', 'Cost savings of 40–60% vs. local hiring without quality trade-offs', 'Dedicated team model with daily standups and Slack communication', 'Flexible engagement models: project-based or time-and-materials']}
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
              Offshore Development Expertise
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
              Why Choose Our Offshore Services
            </h2>
          </FadeIn>

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {[
              'Proven offshore development track record',
              'Onshore project management and oversight',
              '30-50% cost savings vs. onshore development',
              'Flexible engagement models',
              'Quality control and compliance',
              'Seamless communication and collaboration',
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
              Ready to Expand Your Development Capacity?
            </h2>
            <p className="mt-4 text-lg text-muted-foreground max-w-2xl">
              Let's discuss how offshore development can scale your team cost-effectively.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3 text-base font-medium text-primary-foreground transition-all hover:bg-primary/90 hover:shadow-lg hover:shadow-primary/25"
              >
                Discuss Options <ArrowRight className="h-5 w-5" />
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
