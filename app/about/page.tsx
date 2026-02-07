import Link from 'next/link'
import type { Metadata } from 'next'
import { ArrowRight, Target, Heart, Zap, Users, Shield, Globe } from 'lucide-react'
import { FadeIn } from '@/components/fade-in'

export const metadata: Metadata = {
  title: 'About - Vectris',
  description: 'US-based full-cycle software development company. We build, connect, and scale custom software for businesses.',
}

const values = [
  {
    icon: Target,
    title: 'Outcome-Driven',
    description: 'We measure success by business impact, not lines of code. Every decision starts with your goals.',
  },
  {
    icon: Heart,
    title: 'Honest Partnership',
    description: 'We tell you what you need to hear, not what you want to hear. Transparency builds trust.',
  },
  {
    icon: Zap,
    title: 'Move Fast, Ship Smart',
    description: 'Agile sprints with real deliverables. We ship working software early and iterate based on feedback.',
  },
  {
    icon: Shield,
    title: 'Quality First',
    description: 'Clean code, comprehensive testing, and security baked in from day one. No shortcuts.',
  },
  {
    icon: Users,
    title: 'Collaborative',
    description: 'We work as an extension of your team, not a black box. Full visibility, always.',
  },
  {
    icon: Globe,
    title: 'Long-Term Thinking',
    description: 'We build systems that scale and last, not quick fixes that create tech debt.',
  },
]

const howWeWork = [
  {
    title: 'US-Based Management',
    description: 'Project management, architecture, and client communication are handled by our US-based team for seamless collaboration in your timezone.',
  },
  {
    title: 'Expert Delivery Team',
    description: 'Our engineering team includes senior developers specializing in integrations, infrastructure, and full-stack web development.',
  },
  {
    title: 'Transparent Process',
    description: 'Weekly demos, sprint reviews, and a shared project board so you always know exactly where things stand.',
  },
  {
    title: 'Flexible Engagement',
    description: 'Project-based, retainer, or dedicated team. We adapt to how your business works, not the other way around.',
  },
]

const credibility = [
  { value: '50+', label: 'Projects Delivered' },
  { value: '12+', label: 'Years of Experience' },
  { value: '98%', label: 'Client Retention' },
  { value: '24/7', label: 'Support Available' },
]

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden pt-32 pb-20 lg:pt-44 lg:pb-28">
        <div className="pointer-events-none absolute inset-0">
          <div className="grid-pattern absolute inset-0" />
          <div className="absolute top-20 right-1/4 h-[500px] w-[500px] rounded-full bg-primary/15 blur-[160px]" />
          <div className="vignette absolute inset-0" />
        </div>
        <div className="relative mx-auto max-w-7xl px-6">
          <FadeIn>
            <span className="text-sm font-medium uppercase tracking-[0.2em] text-primary">About Vectris</span>
            <h1 className="mt-4 max-w-4xl text-4xl font-bold leading-[1.1] tracking-tight text-foreground md:text-5xl lg:text-6xl text-balance">
              We build software that{' '}
              <span className="gradient-text">works together</span>
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
              Vectris is a US-based full-cycle software development company. We specialize in
              custom web applications, system integrations, and high-performance infrastructure
              for businesses that need their tools to actually talk to each other.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Mission */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
            <FadeIn>
              <div>
                <span className="text-sm font-medium uppercase tracking-[0.2em] text-primary">Our Mission</span>
                <h2 className="mt-4 text-3xl font-bold text-foreground md:text-4xl text-balance">
                  Eliminate the friction between your business and your technology
                </h2>
                <p className="mt-4 leading-relaxed text-muted-foreground">
                  Too many businesses are held back by disconnected systems, brittle integrations,
                  and software that was never designed to work together. We exist to fix that.
                </p>
                <p className="mt-4 leading-relaxed text-muted-foreground">
                  We build, connect, and optimize the systems that power your business so you
                  can focus on growth instead of workarounds.
                </p>
              </div>
            </FadeIn>
            <FadeIn delay={100}>
              <div className="grid grid-cols-2 gap-4">
                {credibility.map((item) => (
                  <div
                    key={item.label}
                    className="card-glow flex flex-col items-center rounded-2xl border border-border/50 bg-card p-6 text-center"
                  >
                    <span className="text-3xl font-bold gradient-text">{item.value}</span>
                    <span className="mt-1 text-sm text-muted-foreground">{item.label}</span>
                  </div>
                ))}
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-6">
          <FadeIn>
            <div className="text-center">
              <span className="text-sm font-medium uppercase tracking-[0.2em] text-primary">Our Values</span>
              <h2 className="mt-4 text-3xl font-bold text-foreground md:text-4xl text-balance">
                How we think about building software
              </h2>
            </div>
          </FadeIn>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {values.map((value, index) => (
              <FadeIn key={value.title} delay={index * 80}>
                <div className="card-glow rounded-2xl border border-border/50 bg-card p-6">
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 ring-1 ring-primary/20">
                    <value.icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="text-lg font-semibold text-foreground">{value.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{value.description}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* How We Work */}
      <section className="py-20">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute top-1/2 left-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/5 blur-[160px]" />
        </div>
        <div className="mx-auto max-w-7xl px-6">
          <FadeIn>
            <div className="text-center">
              <span className="text-sm font-medium uppercase tracking-[0.2em] text-primary">How We Work</span>
              <h2 className="mt-4 text-3xl font-bold text-foreground md:text-4xl text-balance">
                Built for partnership, not just delivery
              </h2>
            </div>
          </FadeIn>
          <div className="mt-12 grid gap-6 sm:grid-cols-2">
            {howWeWork.map((item, index) => (
              <FadeIn key={item.title} delay={index * 80}>
                <div className="card-glow flex h-full flex-col rounded-2xl border border-border/50 bg-card p-6">
                  <h3 className="text-lg font-semibold text-foreground">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.description}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative py-24">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent" />
        </div>
        <div className="relative mx-auto max-w-3xl px-6 text-center">
          <FadeIn>
            <h2 className="text-3xl font-bold text-foreground md:text-4xl text-balance">
              Want to work with us?
            </h2>
            <p className="mx-auto mt-4 max-w-xl leading-relaxed text-muted-foreground">
              We&apos;d love to hear about your project. Let&apos;s start with a conversation.
            </p>
            <Link
              href="/contact"
              className="group mt-8 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-primary to-accent/80 px-7 py-3.5 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/25 transition-all hover:shadow-xl hover:shadow-primary/30"
            >
              Talk to an Engineer <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </FadeIn>
        </div>
      </section>
    </>
  )
}
