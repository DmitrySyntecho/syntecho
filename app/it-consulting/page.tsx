import type { Metadata } from 'next'
import { CheckCircle2, Users, Target, TrendingUp, Zap, BarChart3 } from 'lucide-react'
import Link from 'next/link'
import { HeroWithAnimation } from '@/components/hero-with-animation'
import { RelatedServices, type RelatedItem } from '@/components/related-services'
import { AreasWeServe } from '@/components/areas-we-serve'
import { FadeIn } from '@/components/fade-in'
import { ArrowRight } from 'lucide-react'

export const metadata: Metadata = {
  alternates: {
    canonical: '/it-consulting',
  },
  title: 'IT Consulting Company for Small Business | Syntecho',
  description: 'Syntecho is a trusted IT consulting company offering expert IT support for small businesses and enterprises to optimize technology strategy.',
  keywords: 'IT consulting, IT consulting company, IT support, IT support for small business, IT management company, IT consulting services, managed IT support',
  openGraph: {
    title: 'IT Consulting Company for Small Business | Syntecho',
    description: 'Syntecho is a trusted IT consulting company offering expert IT support for small businesses and enterprises to optimize technology strategy.',
    type: 'website',
  },
}

const servicesOffered = [
  {
    icon: Target,
    title: 'Technology Strategy',
    description: 'Syntecho is a trusted IT consulting company offering expert IT support for small businesses and enterprises to optimize technology strategy.',
  },
  {
    icon: TrendingUp,
    title: 'Digital Transformation',
    description: 'Syntecho is a trusted IT consulting company offering expert IT support for small businesses and enterprises to optimize technology strategy.',
  },
  {
    icon: Users,
    title: 'IT Assessments',
    description: 'Syntecho is a trusted IT consulting company offering expert IT support for small businesses and enterprises to optimize technology strategy.',
  },
  {
    icon: Zap,
    title: 'Cloud Strategy',
    description: 'Syntecho is a trusted IT consulting company offering expert IT support for small businesses and enterprises to optimize technology strategy.',
  },
  {
    icon: BarChart3,
    title: 'Cost Optimization',
    description: 'Syntecho is a trusted IT consulting company offering expert IT support for small businesses and enterprises to optimize technology strategy.',
  },
  {
    icon: CheckCircle2,
    title: 'Change Management',
    description: 'Syntecho is a trusted IT consulting company offering expert IT support for small businesses and enterprises to optimize technology strategy.',
  },
]

const relatedServices: RelatedItem[] = [
  {
    title: 'IT Services',
    description: 'Syntecho is a trusted IT consulting company offering expert IT support for small businesses and enterprises to optimize technology strategy.',
    href: '/it-services/',
  },
  {
    title: 'Custom Software Development',
    description: 'Syntecho is a trusted IT consulting company offering expert IT support for small businesses and enterprises to optimize technology strategy.',
    href: '/custom-software-development/',
  },
  {
    title: 'Cloud Migration',
    description: 'Syntecho is a trusted IT consulting company offering expert IT support for small businesses and enterprises to optimize technology strategy.',
    href: '/cloud-migration/',
  },
]

export default function ITConsultingPage() {
  return (
    <main>
      <HeroWithAnimation
        title="IT Consulting & Managed Support for Growing Businesses"
        description="Strategic IT consulting that aligns technology with your business goals. We help you navigate digital transformation, optimize costs, and build resilient infrastructure."
        bullets={[
          'Technology roadmaps aligned with your business objectives',
          'Digital transformation strategy and execution planning',
          'IT infrastructure audits and cost optimization',
          'Vendor selection, procurement, and implementation support',
        ]}
        primaryCTA={{ text: 'Get a Quote', href: '/contact' }}
        secondaryCTA={{ text: 'Learn More', href: '#services' }}
        animationType="code"
      />

      <section id="services" className="py-20 border-t border-border/30">
        <div className="mx-auto max-w-7xl px-6">
          <FadeIn>
            <span className="text-sm font-medium uppercase tracking-[0.2em] text-primary">
              Services
            </span>
            <h2 className="mt-4 text-3xl font-bold text-foreground text-balance">
              IT Consulting Expertise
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
              Why Choose Our IT Consulting
            </h2>
          </FadeIn>

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {[
              'Proven consulting experience across industries',
              'Vendor-independent recommendations',
              'Clear, actionable roadmaps',
              'ROI-focused solutions',
              'Ongoing advisory and support',
              'Smooth implementation assistance',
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
              Ready to Transform Your IT Strategy?
            </h2>
            <p className="mt-4 text-lg text-muted-foreground max-w-2xl">
              Let's discuss how IT consulting can unlock growth and efficiency in your organization.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3 text-base font-medium text-primary-foreground transition-all hover:bg-primary/90 hover:shadow-lg hover:shadow-primary/25"
              >
                Schedule a Strategy Call <ArrowRight className="h-5 w-5" />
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
