import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, Mail, MapPin } from 'lucide-react'
import { FadeIn } from '@/components/fade-in'
import { TeamMarquee } from '@/components/careers/team-marquee'
import { TeamLeadership } from '@/components/careers/team-leadership'
import { HeroVideo } from '@/components/careers/hero-video'
import {
  ROLES,
  MILESTONES,
  PERKS,
  VALUES,
  MARQUEE_TEAM,
  CAREERS_EMAIL,
  applyHref,
} from '@/lib/careers'

export const metadata: Metadata = {
  alternates: { canonical: '/careers' },
  title: 'Careers at Syntecho | Remote Software, AI, and Marketing Roles',
  description:
    'Join Syntecho and work across software, automation, and digital marketing solutions designed to help businesses scale into million-dollar companies. Fully remote roles.',
}

export default function CareersPage() {
  return (
    <>
      {/* ── Hero ─────────────────────────────────────────────────────────── */}
      <section className="relative isolate overflow-hidden bg-[#0D0B1A]">
        {/* The still is the poster, the fallback and the reduced-motion view. */}
        <Image
          src="/images/careers/hero-workspace.webp"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-right"
        />
        <HeroVideo
          webm="/video/careers-hero.webm"
          mp4="/video/careers-hero.mp4"
        />
        {/* Readability scrim — the plate was composed with the left side empty. */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(90deg, rgba(13,11,26,0.97) 0%, rgba(13,11,26,0.86) 42%, rgba(13,11,26,0.35) 72%, rgba(13,11,26,0.15) 100%)',
          }}
        />
        {/* Narrow screens crop to the right — the bright half of the frame — so
            the horizontal gradient above does nothing there. This carries the
            contrast on mobile instead. */}
        <div className="absolute inset-0 bg-[#0D0B1A]/60 md:bg-transparent" />

        <div className="relative mx-auto max-w-7xl px-6 pb-24 pt-36 lg:pb-36 lg:pt-44">
          <div className="max-w-3xl">
            <FadeIn>
              <span className="inline-flex items-center gap-2.5 text-sm font-medium uppercase tracking-[0.2em] text-[#D28AFF]">
                <span className="h-px w-8 bg-[#D28AFF]" />
                Careers at Syntecho
              </span>
            </FadeIn>
            <FadeIn delay={90}>
              <h1 className="mt-5 text-balance text-4xl font-bold leading-[1.06] tracking-tight text-white md:text-5xl lg:text-[3.6rem]">
                Be part of the circle
              </h1>
            </FadeIn>
            <FadeIn delay={170}>
              <p className="mb-0 mt-6 max-w-2xl text-lg leading-relaxed text-white/75">
                Join Syntecho and work across software, automation, and digital marketing solutions
                designed to help businesses scale into million-dollar companies.
              </p>
            </FadeIn>
            <FadeIn delay={250}>
              <div className="mt-10 flex flex-wrap items-center gap-4">
                <Link href="#open-roles" className="btn-primary cta-attention">
                  See our open roles
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
                <span className="inline-flex items-center gap-2 text-sm text-white/55">
                  <MapPin className="h-4 w-4" />
                  100% remote, worldwide
                </span>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

{/* ── Who we are ───────────────────────────────────────────────────── */}
      <section className="pb-16 pt-24 lg:pb-20 lg:pt-28">
        <div className="mx-auto grid max-w-7xl items-start gap-10 px-6 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-20">
          <FadeIn>
            <span className="text-sm font-medium uppercase tracking-[0.2em] text-primary">
              Who we are
            </span>
            <h2 className="mb-0 mt-4 text-balance text-3xl font-bold tracking-tight text-foreground md:text-4xl">
              We build systems, not just software.
            </h2>
          </FadeIn>
          <FadeIn delay={130}>
            <div className="flex flex-col gap-5">
              <p className="mb-0 max-w-none text-lg leading-relaxed text-muted-foreground">
                Syntecho builds custom software, AI automation, and business-process integrations for
                growing companies across the United States — and runs the omni-channel marketing that
                helps them grow. Our clients are growing companies that have outgrown off-the-shelf
                tools and need software designed around the way they actually operate.
              </p>
              <p className="mb-0 max-w-none text-lg leading-relaxed text-muted-foreground">
                Our developers, designers, and marketers focus on one thing:{' '}
                <span className="font-semibold text-foreground">
                  results that grow our clients&apos; businesses.
                </span>
              </p>
            </div>
          </FadeIn>
        </div>
      </section>

{/* ── Open roles ───────────────────────────────────────────────────── */}
      <section id="open-roles" className="scroll-mt-24 border-y border-border/50 bg-secondary/30 py-24 lg:py-28">
        <div className="mx-auto max-w-7xl px-6">
          <FadeIn className="max-w-3xl">
            <span className="text-sm font-medium uppercase tracking-[0.2em] text-primary">
              We&apos;re hiring
            </span>
            <h2 className="mb-0 mt-4 text-balance text-3xl font-bold tracking-tight text-foreground md:text-4xl">
              Open roles at Syntecho
            </h2>
          </FadeIn>

          {ROLES.length > 0 ? (
            <div className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {ROLES.map((role, index) => (
                <FadeIn key={role.title} delay={index * 70}>
                  <article className="card-light-glow flex h-full flex-col rounded-2xl border border-border bg-card p-7">
                    <Image
                      src={role.icon}
                      alt=""
                      width={256}
                      height={256}
                      sizes="64px"
                      className="mb-5 h-16 w-16 rounded-2xl"
                    />
                    <h3 className="mb-0 text-xl font-semibold tracking-tight text-foreground">
                      {role.title}
                    </h3>

                    <dl className="mt-5 space-y-1.5 text-sm">
                      {[
                        ['Department', role.department],
                        ['Location', role.location],
                        ['Employment type', role.employmentType],
                      ].map(([label, value]) => (
                        <div key={label} className="flex gap-2">
                          <dt className="shrink-0 text-muted-foreground">{label}:</dt>
                          <dd className="font-medium text-foreground/85">{value}</dd>
                        </div>
                      ))}
                    </dl>

                    <p className="mb-0 mt-5 max-w-none flex-1 text-base leading-relaxed text-muted-foreground">
                      {role.description}
                    </p>

                    <a
                      href={applyHref(role.title)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-7 inline-flex w-fit items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-all hover:-translate-y-0.5 hover:bg-primary/90 hover:shadow-lg hover:shadow-primary/25"
                    >
                      Click to apply
                      <ArrowRight className="h-4 w-4" />
                    </a>
                  </article>
                </FadeIn>
              ))}
            </div>
          ) : (
            <FadeIn delay={80}>
              <div className="mt-12 rounded-2xl border border-dashed border-border bg-card/60 p-10 text-center md:p-14">
                <h3 className="mb-0 text-xl font-semibold text-foreground">
                  No open roles at this time
                </h3>
                <p className="mx-auto mb-0 mt-3 max-w-2xl text-base leading-relaxed text-muted-foreground">
                  We hire selectively. If you&apos;re an experienced software engineer, AI developer,
                  or digital marketer and want to explore working together, reach out directly at{' '}
                  <a
                    href={applyHref()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-primary underline decoration-primary/30 underline-offset-4 transition-colors hover:decoration-primary"
                  >
                    {CAREERS_EMAIL}
                  </a>
                  .
                </p>
              </div>
            </FadeIn>
          )}
        </div>
      </section>

{/* ── Open application ─────────────────────────────────────────────── */}
      <section className="py-24 lg:py-28">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <FadeIn>
            <h2 className="mb-0 text-balance text-3xl font-bold tracking-tight text-foreground md:text-4xl">
              Don&apos;t see your role?
            </h2>
            <p className="mx-auto mb-0 mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground">
              Send us your CV anyway. We built this company by spotting the right people before we had
              the perfect title for them. Tell us what you do best, and we&apos;ll tell you if
              there&apos;s a place for it here.
            </p>
          </FadeIn>
          <FadeIn delay={120}>
            <div className="mt-9 flex flex-col items-center gap-4">
              <a
                href={applyHref()}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
              >
                <Mail className="mr-2 h-4 w-4" />
                Click to send a message
              </a>
              <a
                href={`mailto:${CAREERS_EMAIL}`}
                className="text-sm font-medium text-primary underline decoration-primary/30 underline-offset-4 transition-colors hover:decoration-primary"
              >
                {CAREERS_EMAIL}
              </a>
            </div>
          </FadeIn>
        </div>
      </section>

{/* ── History ──────────────────────────────────────────────────────── */}
      <section className="border-y border-border/50 bg-secondary/30 py-24 lg:py-28">
        <div className="mx-auto max-w-7xl px-6">
          <FadeIn className="max-w-3xl">
            <span className="text-sm font-medium uppercase tracking-[0.2em] text-primary">
              How we got here
            </span>
            <h2 className="mb-0 mt-4 text-balance text-3xl font-bold tracking-tight text-foreground md:text-4xl">
              Our history
            </h2>
          </FadeIn>

          <ol className="mt-14 space-y-6 lg:space-y-8">
            {MILESTONES.map((milestone, index) => (
              <li key={milestone.year}>
                <FadeIn delay={index * 80}>
                  <article
                    className={`card-light-glow grid overflow-hidden rounded-[1.75rem] border border-border bg-card lg:grid-cols-2 ${
                      index % 2 === 1 ? 'lg:[&>figure]:order-last' : ''
                    }`}
                  >
                    <figure className="relative m-0 aspect-[4/3] bg-[#0D0B1A] lg:aspect-auto lg:min-h-[19rem]">
                      <Image
                        src={milestone.image}
                        alt={milestone.imageAlt}
                        fill
                        sizes="(max-width: 1024px) 100vw, 50vw"
                        className="object-cover"
                      />
                    </figure>
                    <div className="flex flex-col justify-center p-7 md:p-10">
                      <div className="mb-4 flex items-center gap-3">
                        <span className="inline-flex items-center rounded-full bg-primary/10 px-3.5 py-1.5 font-mono text-sm font-bold tracking-wide text-primary">
                          {milestone.year}
                        </span>
                        <span className="h-px flex-1 bg-border" />
                      </div>
                      <h3 className="mb-0 text-2xl font-semibold tracking-tight text-foreground">
                        {milestone.title}
                      </h3>
                      <p className="mb-0 mt-3 max-w-none text-base leading-relaxed text-muted-foreground">
                        {milestone.body}
                      </p>
                    </div>
                  </article>
                </FadeIn>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ── Team ─────────────────────────────────────────────────────────── */}
      <section className="py-24 lg:py-28">
        <div className="mx-auto max-w-7xl px-6">
          <FadeIn className="max-w-3xl">
            <span className="text-sm font-medium uppercase tracking-[0.2em] text-primary">
              Who you&apos;ll work with
            </span>
            <h2 className="mb-0 mt-4 text-balance text-3xl font-bold tracking-tight text-foreground md:text-4xl">
              Meet the leadership team
            </h2>
          </FadeIn>

          <div className="mt-14">
            <TeamLeadership />
          </div>
        </div>

        {/* The rest of the roster, when there is one — full-bleed. */}
        {MARQUEE_TEAM.length > 0 && (
          <div className="mt-16 lg:mt-20">
            <TeamMarquee />
          </div>
        )}
      </section>

{/* ── Perks ────────────────────────────────────────────────────────── */}
      <section className="border-y border-border/50 bg-secondary/30 py-24 lg:py-28">
        <div className="mx-auto max-w-7xl px-6">
          <FadeIn className="max-w-3xl">
            <span className="text-sm font-medium uppercase tracking-[0.2em] text-primary">
              What you get
            </span>
            <h2 className="mb-0 mt-4 text-balance text-3xl font-bold tracking-tight text-foreground md:text-4xl">
              Perks of working with us
            </h2>
          </FadeIn>

          <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {PERKS.map((perk, index) => (
              <FadeIn key={perk.title} delay={index * 70}>
                <article className="card-light-glow flex h-full flex-col rounded-2xl border border-border bg-card p-7">
                  <Image
                    src={perk.icon}
                    alt=""
                    width={256}
                    height={256}
                    sizes="64px"
                    className="mb-5 h-16 w-16 rounded-2xl"
                  />
                  <h3 className="mb-0 text-xl font-semibold tracking-tight text-foreground">
                    {perk.title}
                  </h3>
                  <p className="mb-0 mt-3 max-w-none text-base leading-relaxed text-muted-foreground">
                    {perk.body}
                  </p>
                </article>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

{/* ── Mission ──────────────────────────────────────────────────────── */}
      <section className="relative isolate overflow-hidden bg-[#0D0B1A] py-24 lg:py-32">
        <Image
          src="/images/careers/mission-lattice.webp"
          alt=""
          fill
          sizes="100vw"
          className="object-cover object-right"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(90deg, rgba(13,11,26,0.97) 0%, rgba(13,11,26,0.9) 45%, rgba(13,11,26,0.45) 78%, rgba(13,11,26,0.2) 100%)',
          }}
        />
        <div className="absolute inset-0 bg-[#0D0B1A]/35 lg:bg-transparent" />

        <div className="relative mx-auto max-w-7xl px-6">
          <div className="max-w-3xl">
            <FadeIn>
              <span className="inline-flex items-center gap-2.5 text-sm font-medium uppercase tracking-[0.2em] text-[#D28AFF]">
                <span className="h-px w-8 bg-[#D28AFF]" />
                Our mission
              </span>
            </FadeIn>
            <FadeIn delay={90}>
              <h2 className="mb-0 mt-5 text-balance text-3xl font-bold leading-[1.15] tracking-tight text-white md:text-4xl">
                Build technology around how businesses actually work
              </h2>
            </FadeIn>
            <FadeIn delay={160}>
              <div className="mt-6 flex flex-col gap-5">
                <p className="mb-0 max-w-none text-lg leading-relaxed text-white/75">
                  Our mission is to bring the technology a business needs together instead of treating
                  every problem as a separate project.
                </p>
                <p className="mb-0 max-w-none text-lg leading-relaxed text-white/75">
                  Marketing creates attention. Growth creates new demands. Software gives businesses
                  the tools to handle those demands, and AI opens new ways to make those systems
                  smarter and more efficient.
                </p>
                <p className="mb-0 max-w-none text-lg leading-relaxed text-white/75">
                  At Syntecho, we bring those pieces together. Our work solves real-life problems and
                  makes a measurable difference to the businesses using it.
                </p>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

{/* ── Values ───────────────────────────────────────────────────────── */}
      <section className="py-24 lg:py-28">
        <div className="mx-auto max-w-7xl px-6">
          <FadeIn className="max-w-3xl">
            <span className="text-sm font-medium uppercase tracking-[0.2em] text-primary">
              How we work
            </span>
            <h2 className="mb-0 mt-4 text-balance text-3xl font-bold tracking-tight text-foreground md:text-4xl">
              The values behind how we work
            </h2>
          </FadeIn>

          <div className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {VALUES.map((value, index) => (
              <FadeIn key={value.title} delay={index * 70}>
                <article className="card-light-glow flex h-full flex-col rounded-2xl border border-border bg-card p-7">
                  <Image
                    src={value.icon}
                    alt=""
                    width={256}
                    height={256}
                    sizes="64px"
                    className="mb-5 h-16 w-16 rounded-2xl"
                  />
                  <h3 className="mb-0 text-lg font-semibold tracking-tight text-foreground">
                    {value.title}
                  </h3>
                  <p className="mb-0 mt-3 max-w-none text-sm leading-relaxed text-muted-foreground">
                    {value.body}
                  </p>
                </article>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

    </>
  )
}
