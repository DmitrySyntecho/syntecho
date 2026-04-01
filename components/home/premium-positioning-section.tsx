import Link from 'next/link'
import {
  Building2, Briefcase, Users, Award, CheckCircle2, TrendingUp,
  Lightbulb, Lock, BarChart3, Zap, Target, Headphones
} from 'lucide-react'
import { FadeIn } from '@/components/fade-in'
import { DecorativeBgDark } from '@/components/decorative-bg-dark'

const positioningPoints = [
  {
    icon: Building2,
    title: 'Systems Implementation',
    description: 'We don\'t build apps. We architect integrated business systems that scale with your growth.',
  },
  {
    icon: Briefcase,
    title: 'Enterprise-Ready',
    description: 'Built for compliance, security, and reliability. Trusted by growing companies across industries.',
  },
  {
    icon: Users,
    title: 'Partnership Approach',
    description: 'Dedicated teams, transparent processes, and alignment with your business outcomes.',
  },
  {
    icon: Award,
    title: 'Proven Expertise',
    description: 'CRM implementations, workflow automation, AI systems—hundreds of successful deployments.',
  },
]

const targetSegments = [
  {
    icon: Briefcase,
    title: 'Growing Companies',
    description: '$5M-$50M companies scaling operations and needing integrated technology.',
    color: 'oklch(0.72 0.15 195)',
  },
  {
    icon: Users,
    title: 'Professional Services',
    description: 'Law firms, consulting, accounting—organizations with complex operational needs.',
    color: 'oklch(0.58 0.23 290)',
  },
  {
    icon: TrendingUp,
    title: 'Industries in Transition',
    description: 'Firms digitizing operations or consolidating legacy systems into modern platforms.',
    color: 'oklch(0.72 0.19 145)',
  },
]

export function PremiumPositioningSection() {
  return (
    <>
      {/* Brand Positioning */}
      <section className="relative py-24">
        <DecorativeBgDark variant="workflows" opacity={0.15} />
        <div className="relative mx-auto max-w-7xl px-6">
          <FadeIn className="text-center mb-16">
            <span className="text-sm font-medium uppercase tracking-[0.2em] text-primary">Why Syntecho</span>
            <h2 className="mt-4 text-3xl font-bold text-foreground md:text-4xl text-balance mb-6">
              Premium engineering for ambitious companies
            </h2>
            <p className="mx-auto max-w-2xl text-foreground/60 text-lg">
              We position software as the strategic differentiator. Our approach—systems implementation,
              not app development—attracts companies ready to optimize for growth and competitive advantage.
            </p>
          </FadeIn>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {positioningPoints.map((point, index) => (
              <FadeIn key={point.title} delay={index * 80}>
                <div className="flex flex-col rounded-xl border border-border/30 bg-card/50 p-6 hover:border-primary/30 transition-all">
                  <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-primary/15 ring-1 ring-primary/20">
                    <point.icon className="h-5 w-5 text-primary" />
                  </div>
                  <h3 className="font-bold text-foreground">{point.title}</h3>
                  <p className="mt-2 flex-1 text-sm text-foreground/70">{point.description}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Who We Serve */}
      <section className="relative py-24 bg-gradient-to-b from-transparent via-primary/5 to-transparent">
        <div className="mx-auto max-w-7xl px-6">
          <FadeIn className="text-center mb-16">
            <span className="text-sm font-medium uppercase tracking-[0.2em] text-primary">Our Focus</span>
            <h2 className="mt-4 text-3xl font-bold text-foreground md:text-4xl text-balance mb-6">
              Who We Serve
            </h2>
            <p className="mx-auto max-w-2xl text-foreground/60 text-lg">
              We work with companies ready to invest in technology as a competitive advantage.
              The right partners for transformational engagements.
            </p>
          </FadeIn>

          <div className="grid gap-8 md:grid-cols-3">
            {targetSegments.map((segment, index) => (
              <FadeIn key={segment.title} delay={index * 100}>
                <div
                  className="group rounded-2xl border border-border/50 bg-card/50 p-8 transition-all hover:border-primary/30"
                  style={{
                    borderTopColor: `${segment.color}50`,
                  }}
                >
                  <div
                    className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl"
                    style={{ backgroundColor: `${segment.color}15`, boxShadow: `0 0 0 1px ${segment.color}30` }}
                  >
                    <segment.icon className="h-6 w-6" style={{ color: segment.color }} />
                  </div>
                  <h3 className="text-lg font-bold text-foreground mb-2">{segment.title}</h3>
                  <p className="text-sm text-foreground/70">{segment.description}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Strategic Advantages */}
      <section className="relative py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-12 md:grid-cols-2 items-center">
            <FadeIn>
              <div>
                <span className="text-sm font-medium uppercase tracking-[0.2em] text-primary">Strategic Value</span>
                <h2 className="mt-4 text-3xl font-bold text-foreground md:text-4xl text-balance mb-6">
                  Expertise that compounds over time
                </h2>
                <p className="text-foreground/70 text-lg leading-relaxed mb-6">
                  Every implementation we deliver strengthens your competitive position. From initial systems audit
                  through ongoing optimization, we treat your business systems as strategic infrastructure—built to
                  evolve with your company.
                </p>

                <ul className="space-y-3">
                  {[
                    'Multi-year partnerships with Fortune 500 companies and emerging growth firms',
                    'Proven implementations across SaaS, professional services, and enterprise clients',
                    'Proprietary playbooks for CRM implementation, workflow automation, and AI integration',
                    'Dedicated support teams ensure smooth scaling and continuous optimization'
                  ].map((item, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <CheckCircle2 className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                      <span className="text-foreground/80">{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-8">
                  <Link
                    href="/about"
                    className="inline-flex items-center gap-2 text-primary font-semibold hover:underline"
                  >
                    Learn more about our team →
                  </Link>
                </div>
              </div>
            </FadeIn>

            <FadeIn delay={100}>
              <div className="grid gap-4">
                {[
                  { label: 'Industries Served', value: '15+' },
                  { label: 'Successful Projects', value: '100+' },
                  { label: 'Years Experience', value: '8+' },
                  { label: 'Client Retention', value: '92%' },
                ].map((stat) => (
                  <div key={stat.label} className="rounded-xl border border-border/30 bg-card/50 p-6">
                    <div className="text-3xl font-bold gradient-text mb-1">{stat.value}</div>
                    <div className="text-sm text-foreground/60">{stat.label}</div>
                  </div>
                ))}
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Partnership Model Teaser */}
      <section className="relative py-24 bg-gradient-to-b from-transparent via-primary/5 to-transparent">
        <div className="mx-auto max-w-7xl px-6 text-center">
          <FadeIn>
            <Briefcase className="h-8 w-8 mx-auto mb-4 text-primary" />
            <h2 className="text-3xl font-bold text-foreground md:text-4xl text-balance mb-4">
              For Consulting Firms
            </h2>
            <p className="mx-auto max-w-2xl text-foreground/60 text-lg mb-8">
              Looking to expand your service portfolio? Partner with Syntecho to white-label software engineering
              and AI automation, deepen client relationships, and unlock new revenue streams.
            </p>
            <Link
              href="/for-consulting-firms"
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-primary to-accent/80 px-7 py-3.5 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/25 transition-all hover:shadow-xl hover:shadow-primary/30"
            >
              Explore Partnerships →
            </Link>
          </FadeIn>
        </div>
      </section>
    </>
  )
}
