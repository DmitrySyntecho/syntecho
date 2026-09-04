import type { Metadata } from 'next'
import Link from 'next/link'
import {
  ArrowRight,
  BadgeCheck,
  BriefcaseBusiness,
  CheckCircle2,
  Eye,
  Gem,
  Lightbulb,
  Megaphone,
  Shield,
  Sparkles,
  Target,
  Users,
} from 'lucide-react'
import { FadeIn } from '@/components/fade-in'

export const metadata: Metadata = {
  alternates: {
    canonical: '/careers',
  },
  title: 'Careers at Syntecho | Remote Software, Design, and Marketing Roles',
  description:
    'Join the Syntecho team. Explore remote roles across software development, UI/UX design, marketing, paid media, and account management.',
}

const highlights = [
  'Remote-first positions with direct ownership',
  'Development, design, and marketing roles',
  'Work tied to measurable client outcomes',
  'Small team, fast decisions, real responsibility',
]

const capabilities = [
  {
    title: 'Custom software',
    description: 'Production-grade systems, portals, dashboards, and internal tools built around how clients actually operate.',
  },
  {
    title: 'AI automation',
    description: 'Automations that eliminate manual work, connect data, and help teams move faster without adding complexity.',
  },
  {
    title: 'Growth marketing',
    description: 'Omni-channel campaigns, paid media, and performance reporting designed to move pipeline and revenue.',
  },
]

const roles = [
  {
    title: 'PPC Specialist',
    description:
      'Manage paid campaigns across Google Ads, Microsoft Ads, and social platforms with testing, tracking, and ROI reporting.',
  },
  {
    title: 'AI Agent & VoIP Telephony Specialist',
    description:
      'Build AI-driven call flows, agent automations, and VoIP integrations that improve communication workflows and response speed.',
  },
  {
    title: 'Video Editor / Content Creator',
    description:
      'Create and edit video content for marketing campaigns, social channels, and brand storytelling across client accounts.',
  },
  {
    title: 'Senior Full-Stack Web Developer',
    description:
      'Lead development of modern web applications across frontend and backend, from architecture and APIs to deployment and support.',
  },
  {
    title: 'Business Analyst',
    description:
      'Translate business needs into clear requirements, process improvements, and technical direction that support delivery and growth.',
  },
]

const missionVision = [
  {
    icon: Eye,
    eyebrow: 'Our Vision',
    title: 'To empower growing businesses through intelligent systems, automation, and scalable technology solutions.',
  },
  {
    icon: Target,
    eyebrow: 'Our Mission',
    title: 'To build systems, not just software.',
    description:
      'Through custom development, AI automation, and business process integration that drive measurable outcomes.',
  },
]

const values = [
  {
    icon: Target,
    title: 'Result-Oriented',
    description:
      "We focus on measurable success, ensuring our clients' goals become our own, with strategies designed for growth and impact.",
  },
  {
    icon: Shield,
    title: 'Transparency',
    description:
      'Honesty and openness are the foundation of trust. We tackle both challenges and successes with the same level of integrity.',
  },
  {
    icon: Lightbulb,
    title: 'Innovation',
    description:
      'We embrace continuous learning, quickly adapting to new trends to provide cost-efficient, cutting-edge solutions.',
  },
  {
    icon: Users,
    title: 'Accountability',
    description:
      'Excellence starts with owning our actions. We take full responsibility and hold each other to the highest standards.',
  },
  {
    icon: BadgeCheck,
    title: 'Integrity',
    description:
      'Strong ethics guide everything we do. We act as trusted partners, maintaining credibility and doing the right thing even when no one is watching.',
  },
  {
    icon: BriefcaseBusiness,
    title: 'Ethics',
    description:
      "We apply the same strategies and tools to our clients' businesses that we use for our own: honest, proven, and results-driven.",
  },
  {
    icon: Gem,
    title: 'Professionalism',
    description:
      'We get the job done right, never compromise on quality, and always deliver on our promises with precision and dedication.',
  },
]

const primaryValues = values.slice(0, 4)
const secondaryValues = values.slice(4)

export default function CareersPage() {
  return (
    <>
      <section className="relative overflow-hidden pt-28 pb-20 lg:pt-36 lg:pb-28">
        <div className="pointer-events-none absolute inset-0">
          <div className="grid-pattern absolute inset-0" />
          <div
            className="absolute inset-x-0 top-0 h-full"
            style={{
              background:
                'radial-gradient(ellipse 70% 55% at 50% 20%, oklch(0.58 0.23 290 / 0.16) 0%, transparent 72%)',
            }}
          />
        </div>

        <div className="relative mx-auto max-w-7xl px-6">
          <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-16">
            <div className="flex flex-col gap-5">
              <FadeIn>
                <span className="inline-flex w-fit items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-4 py-1.5 text-sm font-medium uppercase tracking-[0.2em] text-primary">
                  <Sparkles className="h-4 w-4" />
                  We&apos;re hiring
                </span>
              </FadeIn>
              <FadeIn delay={100}>
                <h1 className="max-w-3xl text-4xl font-bold leading-[1.05] tracking-tight text-balance text-foreground md:text-5xl lg:text-[3.4rem]">
                  Join the Syntecho team
                </h1>
              </FadeIn>
              <FadeIn delay={180}>
                <p className="max-w-2xl text-lg leading-relaxed text-muted-foreground">
                  Build the systems that power business growth. Syntecho is a remote-first software development and digital marketing company building custom software, automation, and campaigns that move real numbers.
                </p>
              </FadeIn>
              <FadeIn delay={250}>
                <ul className="space-y-2.5">
                  {highlights.map((item) => (
                    <li key={item} className="flex items-center gap-2.5 text-sm text-foreground/75">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-primary" />
                      {item}
                    </li>
                  ))}
                </ul>
              </FadeIn>
              <FadeIn delay={320}>
                <div className="flex flex-wrap gap-4 pt-2">
                  <Link
                    href="#open-roles"
                    className="inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/25 transition-all hover:bg-primary/90"
                  >
                    View open roles <ArrowRight className="h-4 w-4" />
                  </Link>
                  <a
                    href="mailto:hello@syntecho.com?subject=Application%20for%20Syntecho"
                    className="inline-flex items-center gap-2 rounded-xl border border-primary/25 bg-white/80 px-6 py-3 text-sm font-semibold text-primary transition-all hover:bg-primary/10"
                  >
                    Email your application
                  </a>
                </div>
              </FadeIn>
            </div>

            <FadeIn delay={220} className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-[2rem] border border-primary/15 bg-white/85 p-6 shadow-[0_30px_80px_-40px_rgba(124,58,237,0.45)] backdrop-blur-sm sm:col-span-2">
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                    <Users className="h-6 w-6" />
                  </div>
                  <div>
                    <p className="mb-0 text-sm font-semibold uppercase tracking-[0.18em] text-primary">Remote Positions</p>
                    <p className="mb-0 text-base text-foreground/70">Across development, design, and marketing.</p>
                  </div>
                </div>
              </div>
              {capabilities.map((capability) => (
                <div
                  key={capability.title}
                  className="rounded-[1.75rem] border border-border/60 bg-white/85 p-6 shadow-[0_24px_60px_-44px_rgba(76,29,149,0.45)] backdrop-blur-sm"
                >
                  <p className="mb-2 text-sm font-semibold uppercase tracking-[0.18em] text-primary">{capability.title}</p>
                  <p className="mb-0 text-base leading-relaxed text-foreground/70">{capability.description}</p>
                </div>
              ))}
            </FadeIn>
          </div>
        </div>
      </section>

      <section className="section-light py-24">
        <div className="mx-auto grid max-w-7xl items-start gap-12 px-6 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:gap-20">
          <FadeIn>
            <span className="text-sm font-medium uppercase tracking-[0.2em] text-primary">We are Syntecho</span>
            <h2 className="mt-4 text-balance text-3xl font-bold md:text-4xl" style={{ color: 'oklch(0.15 0.02 285)' }}>
              We build systems, not just software.
            </h2>
          </FadeIn>
          <FadeIn delay={140}>
            <div className="space-y-5">
              <p className="max-w-none text-lg leading-relaxed" style={{ color: 'oklch(0.4 0.02 285)' }}>
                Syntecho engineers custom software, AI automation, and business-process integrations for growing companies across the United States and runs the omni-channel marketing that helps them grow.
              </p>
              <p className="max-w-none text-lg leading-relaxed" style={{ color: 'oklch(0.4 0.02 285)' }}>
                Our developers, designers, and marketers focus on one thing: results that grow our clients&apos; businesses. That means practical systems, clean execution, and people who care about outcomes rather than activity.
              </p>
            </div>
          </FadeIn>
        </div>
      </section>

      <section id="open-roles" className="py-24">
        <div className="mx-auto max-w-7xl px-6">
          <FadeIn className="max-w-3xl">
            <span className="text-sm font-medium uppercase tracking-[0.2em] text-primary">Careers · Open roles</span>
            <h2 className="mt-4 text-balance text-3xl font-bold text-foreground md:text-4xl">
              Come build with us
            </h2>
            <p className="max-w-2xl text-lg leading-relaxed text-muted-foreground">
              Remote positions across development, design, and marketing. Found a good fit? Click apply to start the conversation.
            </p>
          </FadeIn>

          <div className="mt-14 grid gap-6 lg:grid-cols-2 xl:grid-cols-3">
            {roles.map((role, index) => (
              <FadeIn key={role.title} delay={index * 70}>
                <article className="flex h-full flex-col rounded-[1.75rem] border border-border/60 bg-card p-7 shadow-[0_24px_64px_-46px_rgba(124,58,237,0.45)] transition-all hover:-translate-y-1 hover:border-primary/25">
                  <div className="mb-5 flex items-center justify-between gap-3">
                    <span className="inline-flex items-center rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-primary">
                      Fully remote
                    </span>
                    <Megaphone className="h-4 w-4 text-primary/50" />
                  </div>
                  <h3 className="mb-3 text-2xl font-semibold text-foreground">{role.title}</h3>
                  <p className="mb-0 max-w-none flex-1 text-base leading-relaxed text-foreground/70">
                    {role.description}
                  </p>
                  <div className="mt-6">
                    <a
                      href={`mailto:hello@syntecho.com?subject=${encodeURIComponent(`Application - ${role.title}`)}`}
                      className="inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/20 transition-all hover:bg-primary/90"
                    >
                      Apply <ArrowRight className="h-4 w-4" />
                    </a>
                  </div>
                </article>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section className="section-light py-24">
        <div className="mx-auto max-w-7xl px-6">
          <FadeIn>
            <div className="relative">
              <div className="mx-auto max-w-3xl text-center">
                <span className="text-sm font-medium uppercase tracking-[0.2em] text-primary">What drives us</span>
                <h2 className="mt-4 text-balance text-3xl font-bold md:text-4xl" style={{ color: 'oklch(0.15 0.02 285)' }}>
                  Our mission, vision, and core values
                </h2>
                <p className="mx-auto max-w-2xl text-lg leading-relaxed" style={{ color: 'oklch(0.4 0.02 285)' }}>
                  These principles shape how we build, communicate, and deliver. They are the operating system behind every decision at Syntecho.
                </p>
              </div>

              <div className="mt-12 space-y-12">
                {missionVision.map((item, index) => (
                  <FadeIn key={item.eyebrow} delay={index * 90}>
                    <div className="rounded-[2rem] border border-primary/12 bg-white/80 px-5 py-6 shadow-[0_24px_60px_-46px_rgba(124,58,237,0.18)] backdrop-blur-sm sm:px-8 sm:py-8">
                      <div className="mx-auto flex max-w-5xl flex-col items-center text-center">
                        <div className="relative mb-6 flex items-center justify-center">
                          <div className="absolute left-1/2 top-1/2 h-16 w-16 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/10 blur-md" />
                          <div className="relative z-10 flex h-[4.5rem] w-[4.5rem] items-center justify-center rounded-full border border-primary/15 bg-white shadow-[0_14px_34px_-20px_rgba(124,58,237,0.65)]">
                            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-[inset_0_1px_0_rgba(255,255,255,0.3)]">
                              <item.icon className="h-7 w-7" />
                            </div>
                          </div>
                        </div>

                        <div className="relative mb-7 inline-flex w-full max-w-[30rem] items-center justify-center">
                          <div className="absolute left-0 right-0 top-1/2 h-px -translate-y-1/2 bg-primary/20" />
                          <div className="relative inline-flex items-center rounded-full bg-[linear-gradient(135deg,rgba(124,58,237,1),rgba(109,40,217,0.95),rgba(139,92,246,0.92))] px-5 py-2.5 text-sm font-bold uppercase tracking-[0.1em] text-white shadow-[0_18px_40px_-20px_rgba(124,58,237,0.8)] sm:px-8 sm:text-base">
                            {item.eyebrow}
                          </div>
                        </div>

                        <div className="max-w-4xl text-center">
                          {item.eyebrow === 'Our Vision' ? (
                            <p className="mb-0 max-w-none text-xl leading-relaxed text-foreground sm:text-2xl sm:leading-[1.55]">
                              To empower growing businesses through{' '}
                              <span className="font-semibold text-primary">intelligent systems, automation,</span> and scalable technology solutions.
                            </p>
                          ) : (
                            <p className="mb-0 max-w-none text-xl leading-relaxed text-foreground sm:text-2xl sm:leading-[1.55]">
                              To build systems, not just software, through{' '}
                              <span className="font-semibold text-primary">custom development, AI automation,</span> and{' '}
                              <span className="font-semibold text-primary">business process integration</span> that drive measurable outcomes.
                            </p>
                          )}
                        </div>
                      </div>
                    </div>
                  </FadeIn>
                ))}

                <FadeIn delay={180}>
                  <div className="rounded-[2rem] border border-primary/12 bg-white/80 px-5 py-8 shadow-[0_24px_60px_-46px_rgba(124,58,237,0.18)] backdrop-blur-sm sm:px-8">
                    <div className="mx-auto max-w-5xl">
                      <div className="mb-8 flex flex-col items-center text-center">
                        <div className="relative mb-6 flex items-center justify-center">
                          <div className="absolute left-1/2 top-1/2 h-16 w-16 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/10 blur-md" />
                          <div className="relative z-10 flex h-[4.5rem] w-[4.5rem] items-center justify-center rounded-full border border-primary/15 bg-white shadow-[0_14px_34px_-20px_rgba(124,58,237,0.65)]">
                            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-[inset_0_1px_0_rgba(255,255,255,0.3)]">
                              <Gem className="h-7 w-7" />
                            </div>
                          </div>
                        </div>

                        <div className="relative mb-6 inline-flex w-full max-w-[36rem] items-center justify-center">
                          <div className="absolute left-0 right-0 top-1/2 h-px -translate-y-1/2 bg-primary/20" />
                          <div className="relative inline-flex items-center rounded-full bg-[linear-gradient(135deg,rgba(124,58,237,1),rgba(109,40,217,0.95),rgba(139,92,246,0.92))] px-5 py-2.5 text-sm font-bold uppercase tracking-[0.1em] text-white shadow-[0_18px_40px_-20px_rgba(124,58,237,0.8)] sm:px-8 sm:text-base">
                            Our Core Values
                          </div>
                        </div>

                        <p className="max-w-4xl text-base leading-relaxed text-foreground/75 sm:text-lg">
                          These principles are not aspirational posters on a wall. They are the operating system behind every decision, every line of code, and every client engagement at Syntecho.
                        </p>
                      </div>

                      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
                        {primaryValues.map((value, index) => (
                          <FadeIn key={value.title} delay={240 + index * 55}>
                            <div className="flex h-full flex-col rounded-[1.6rem] border border-border/60 bg-card/95 p-6 text-center shadow-[0_24px_64px_-48px_rgba(124,58,237,0.35)]">
                              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-primary/10 text-primary shadow-[0_10px_30px_-18px_rgba(124,58,237,0.7)]">
                                <value.icon className="h-6 w-6" />
                              </div>
                              <h3 className="mb-3 text-lg font-semibold text-foreground sm:text-xl">{value.title}</h3>
                              <div className="mx-auto mb-4 h-1 w-12 rounded-full bg-primary/25" />
                              <p className="mb-0 max-w-none text-base leading-relaxed text-foreground/70">{value.description}</p>
                            </div>
                          </FadeIn>
                        ))}
                      </div>

                      <div className="mt-6 grid gap-6 md:grid-cols-2 xl:mx-auto xl:max-w-[78%] xl:grid-cols-3">
                        {secondaryValues.map((value, index) => (
                          <FadeIn key={value.title} delay={460 + index * 55}>
                            <div className="flex h-full flex-col rounded-[1.6rem] border border-border/60 bg-card/95 p-6 text-center shadow-[0_24px_64px_-48px_rgba(124,58,237,0.35)]">
                              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-primary/10 text-primary shadow-[0_10px_30px_-18px_rgba(124,58,237,0.7)]">
                                <value.icon className="h-6 w-6" />
                              </div>
                              <h3 className="mb-3 text-lg font-semibold text-foreground sm:text-xl">{value.title}</h3>
                              <div className="mx-auto mb-4 h-1 w-12 rounded-full bg-primary/25" />
                              <p className="mb-0 max-w-none text-base leading-relaxed text-foreground/70">{value.description}</p>
                            </div>
                          </FadeIn>
                        ))}
                      </div>
                    </div>
                  </div>
                </FadeIn>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      <section className="py-24">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <FadeIn>
            <span className="text-sm font-medium uppercase tracking-[0.2em] text-primary">Ready to join Syntecho?</span>
            <h2 className="mt-4 text-balance text-3xl font-bold text-foreground md:text-4xl">
              Pick the role that fits and send your application.
            </h2>
            <p className="mx-auto max-w-2xl text-lg leading-relaxed text-muted-foreground">
              We review every submission and follow up when there&apos;s a match. If you don&apos;t see the exact title but your background is relevant, email us anyway.
            </p>
          </FadeIn>
          <FadeIn delay={120}>
            <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link
                href="#open-roles"
                className="inline-flex items-center gap-2 rounded-xl bg-primary px-7 py-3.5 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/25 transition-all hover:bg-primary/90"
              >
                View open roles <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href="mailto:hello@syntecho.com?subject=Application%20for%20Syntecho"
                className="text-sm font-medium text-primary underline decoration-primary/30 underline-offset-4 transition-colors hover:decoration-primary"
              >
                hello@syntecho.com
              </a>
            </div>
          </FadeIn>
        </div>
      </section>
    </>
  )
}
