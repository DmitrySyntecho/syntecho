import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, Mail, MapPin } from 'lucide-react'
import { Reveal } from '@/components/redesign/motion'
import { SectionHead } from '@/components/redesign/kit/section-head'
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

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  openGraph: {
    title: 'Careers at Syntecho | Remote Software, AI, and Marketing Roles',
    description: 'Join Syntecho and work across software, automation, and digital marketing solutions designed to help businesses scale into million-dollar companies. Fully remote roles.',
    url: '/careers',
    siteName: 'Syntecho',
    type: 'website',
    images: ogImage('Careers at Syntecho | Remote Software, AI, and Marketing Roles', '/careers'),
  },
  alternates: { canonical: '/careers' },
  title: 'Careers at Syntecho | Remote Software, AI, and Marketing Roles',
  description:
    'Join Syntecho and work across software, automation, and digital marketing solutions designed to help businesses scale into million-dollar companies. Fully remote roles.',
}

export default function CareersPage() {
  return (
    <>
      {/* ── Hero ─────────────────────────────────────────────────────────── */}
      <section className="rd rd-dark relative isolate overflow-hidden">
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

        <div className="rd-container relative pb-24 pt-[124px] md:pt-[148px] lg:pb-36 lg:pt-44">
          <div className="flex max-w-3xl flex-col gap-6">
            <span className="rd-kicker rd-in" style={{ ['--d' as string]: '0.04s' }}>
              <span className="rd-shard" aria-hidden="true" />
              Careers at Syntecho
            </span>
            <h1 className="rd-h1 rd-hero-h1 rd-in text-white" style={{ ['--d' as string]: '0.1s' }}>
              Be part of the circle
            </h1>
            <p className="rd-lead rd-in mb-0 max-w-2xl" style={{ ['--d' as string]: '0.18s', color: 'var(--rd-on-dark-2)' }}>
              Join Syntecho and work across software, automation, and digital marketing solutions
              designed to help businesses scale into million-dollar companies.
            </p>
            <div className="rd-in flex flex-wrap items-center gap-4 pt-2" style={{ ['--d' as string]: '0.26s' }}>
              <Link href="#open-roles" className="rd-btn rd-btn-primary">
                See our open roles
                <ArrowRight className="h-4 w-4" />
              </Link>
              <span className="inline-flex items-center gap-2 text-[14px]" style={{ color: 'var(--rd-on-dark-3)' }}>
                <MapPin className="h-4 w-4" />
                100% remote, worldwide
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* ── Who we are ───────────────────────────────────────────────────── */}
      <section className="rd rd-white py-24 md:py-28">
        <div className="rd-container grid items-start gap-10 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-20">
          <Reveal from="left" className="flex flex-col gap-5">
            <span className="rd-kicker">
              <span className="rd-shard" aria-hidden="true" />
              Who we are
            </span>
            <h2 className="rd-h2 mb-0">We build systems, not just software.</h2>
          </Reveal>
          <Reveal from="right" className="flex flex-col gap-5">
            <p className="rd-lead mb-0 max-w-none" style={{ color: 'var(--rd-text-2)' }}>
              Syntecho builds custom software, AI automation, and business-process integrations for
              growing companies across the United States — and runs the omni-channel marketing that
              helps them grow. Our clients are growing companies that have outgrown off-the-shelf
              tools and need software designed around the way they actually operate.
            </p>
            <p className="rd-lead mb-0 max-w-none" style={{ color: 'var(--rd-text-2)' }}>
              Our developers, designers, and marketers focus on one thing:{' '}
              <span className="font-medium" style={{ color: 'var(--rd-text)' }}>
                results that grow our clients&apos; businesses.
              </span>
            </p>
          </Reveal>
        </div>
      </section>

      {/* ── Open roles ───────────────────────────────────────────────────── */}
      <section id="open-roles" className="rd rd-paper scroll-mt-24 py-24 md:py-28">
        <div className="rd-container flex flex-col gap-12 md:gap-14">
          <SectionHead kicker={<>We&apos;re hiring</>} title="Open roles at Syntecho" />

          {ROLES.length > 0 ? (
            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {ROLES.map((role, index) => (
                <Reveal key={role.title} from="up" delay={(index % 3) * 0.08}>
                  <article className="rd-card rd-card-light flex h-full flex-col p-7">
                    <Image
                      src={role.icon}
                      alt=""
                      width={256}
                      height={256}
                      sizes="64px"
                      className="mb-6 h-16 w-16 rounded-[14px]"
                    />
                    <h3 className="rd-h3 mb-0">{role.title}</h3>

                    <dl className="mt-5 space-y-1.5 text-[14px]">
                      {[
                        ['Department', role.department],
                        ['Location', role.location],
                        ['Employment type', role.employmentType],
                      ].map(([label, value]) => (
                        <div key={label} className="flex gap-2">
                          <dt className="shrink-0" style={{ color: 'var(--rd-text-3)' }}>{label}:</dt>
                          <dd className="font-medium" style={{ color: 'var(--rd-text)' }}>{value}</dd>
                        </div>
                      ))}
                    </dl>

                    <p className="rd-body mb-0 mt-5 max-w-none flex-1" style={{ color: 'var(--rd-text-2)' }}>
                      {role.description}
                    </p>

                    <a
                      href={applyHref(role.title)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rd-btn rd-btn-primary rd-btn-sm mt-7 w-fit"
                    >
                      Click to apply
                      <ArrowRight className="h-4 w-4" />
                    </a>
                  </article>
                </Reveal>
              ))}
            </div>
          ) : (
            <Reveal from="up">
              <div className="rounded-[20px] border border-dashed bg-white p-10 text-center md:p-14" style={{ borderColor: 'var(--rd-line)' }}>
                <h3 className="rd-h3 mb-0">No open roles at this time</h3>
                <p className="rd-body mx-auto mb-0 mt-3 max-w-2xl" style={{ color: 'var(--rd-text-2)' }}>
                  We hire selectively. If you&apos;re an experienced software engineer, AI developer,
                  or digital marketer and want to explore working together, reach out directly at{' '}
                  <a
                    href={applyHref()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium underline underline-offset-4"
                    style={{ color: 'var(--rd-accent)' }}
                  >
                    {CAREERS_EMAIL}
                  </a>
                  .
                </p>
              </div>
            </Reveal>
          )}
        </div>
      </section>

      {/* ── Open application ─────────────────────────────────────────────── */}
      <section className="rd rd-white py-24 md:py-28">
        <Reveal from="up" className="rd-container flex max-w-3xl flex-col items-center gap-6 text-center">
          <h2 className="rd-h2 mb-0">Don&apos;t see your role?</h2>
          <p className="rd-lead mx-auto mb-0 max-w-2xl" style={{ color: 'var(--rd-text-2)' }}>
            Send us your CV anyway. We built this company by spotting the right people before we had
            the perfect title for them. Tell us what you do best, and we&apos;ll tell you if
            there&apos;s a place for it here.
          </p>
          <div className="flex flex-col items-center gap-4 pt-3">
            <a
              href={applyHref()}
              target="_blank"
              rel="noopener noreferrer"
              className="rd-btn rd-btn-primary"
            >
              <Mail className="h-4 w-4" />
              Click to send a message
            </a>
            <a
              href={`mailto:${CAREERS_EMAIL}`}
              className="text-[14px] font-medium underline underline-offset-4"
              style={{ color: 'var(--rd-accent)' }}
            >
              {CAREERS_EMAIL}
            </a>
          </div>
        </Reveal>
      </section>

      {/* ── History ──────────────────────────────────────────────────────── */}
      <section className="rd rd-paper py-24 md:py-28">
        <div className="rd-container flex flex-col gap-12 md:gap-14">
          <SectionHead kicker="How we got here" title="Our history" />

          <ol className="space-y-6 lg:space-y-8">
            {MILESTONES.map((milestone, index) => (
              <li key={milestone.year}>
                <Reveal from={index % 2 === 1 ? 'right' : 'left'}>
                  <article
                    className={`rd-card rd-card-light grid overflow-hidden rounded-[24px] lg:grid-cols-2 ${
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
                        <span className="font-mono text-[13px]" style={{ color: 'var(--rd-accent)' }}>
                          {milestone.year}
                        </span>
                        <span className="h-px flex-1" style={{ background: 'var(--rd-line)' }} />
                      </div>
                      <h3 className="rd-h3 mb-0 text-[22px]">{milestone.title}</h3>
                      <p className="rd-body mb-0 mt-3 max-w-none" style={{ color: 'var(--rd-text-2)' }}>
                        {milestone.body}
                      </p>
                    </div>
                  </article>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ── Team ─────────────────────────────────────────────────────────── */}
      <section className="rd rd-white py-24 md:py-28">
        <div className="rd-container flex flex-col gap-12 md:gap-14">
          <SectionHead kicker={<>Who you&apos;ll work with</>} title="Meet the leadership team" />
          <TeamLeadership />
        </div>

        {/* The rest of the roster, when there is one — full-bleed. */}
        {MARQUEE_TEAM.length > 0 && (
          <div className="mt-16 lg:mt-20">
            <TeamMarquee />
          </div>
        )}
      </section>

      {/* ── Perks ────────────────────────────────────────────────────────── */}
      <section className="rd rd-paper py-24 md:py-28">
        <div className="rd-container flex flex-col gap-12 md:gap-14">
          <SectionHead kicker="What you get" title="Perks of working with us" />

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {PERKS.map((perk, index) => (
              <Reveal key={perk.title} from="up" delay={(index % 3) * 0.08}>
                <article className="rd-card rd-card-light flex h-full flex-col p-7">
                  <Image
                    src={perk.icon}
                    alt=""
                    width={256}
                    height={256}
                    sizes="64px"
                    className="mb-6 h-16 w-16 rounded-[14px]"
                  />
                  <h3 className="rd-h3 mb-0">{perk.title}</h3>
                  <p className="rd-body mb-0 mt-3 max-w-none" style={{ color: 'var(--rd-text-2)' }}>
                    {perk.body}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Mission ──────────────────────────────────────────────────────── */}
      <section className="rd rd-dark relative isolate overflow-hidden py-24 lg:py-32">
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

        <div className="rd-container relative">
          <Reveal from="left" className="flex max-w-3xl flex-col gap-6">
            <span className="rd-kicker">
              <span className="rd-shard" aria-hidden="true" />
              Our mission
            </span>
            <h2 className="rd-h2 mb-0 text-white">
              Build technology around how businesses actually work
            </h2>
            <div className="flex flex-col gap-5">
              <p className="rd-lead mb-0 max-w-none" style={{ color: 'var(--rd-on-dark-2)' }}>
                Our mission is to bring the technology a business needs together instead of treating
                every problem as a separate project.
              </p>
              <p className="rd-lead mb-0 max-w-none" style={{ color: 'var(--rd-on-dark-2)' }}>
                Marketing creates attention. Growth creates new demands. Software gives businesses
                the tools to handle those demands, and AI opens new ways to make those systems
                smarter and more efficient.
              </p>
              <p className="rd-lead mb-0 max-w-none" style={{ color: 'var(--rd-on-dark-2)' }}>
                At Syntecho, we bring those pieces together. Our work solves real-life problems and
                makes a measurable difference to the businesses using it.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── Values ───────────────────────────────────────────────────────── */}
      <section className="rd rd-white py-24 md:py-28">
        <div className="rd-container flex flex-col gap-12 md:gap-14">
          <SectionHead kicker="How we work" title="The values behind how we work" />

          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {VALUES.map((value, index) => (
              <Reveal key={value.title} from="up" delay={(index % 4) * 0.08}>
                <article className="rd-card rd-card-light flex h-full flex-col p-7">
                  <Image
                    src={value.icon}
                    alt=""
                    width={256}
                    height={256}
                    sizes="64px"
                    className="mb-6 h-16 w-16 rounded-[14px]"
                  />
                  <h3 className="rd-h3 mb-0">{value.title}</h3>
                  <p className="rd-body mb-0 mt-3 max-w-none text-[14px]" style={{ color: 'var(--rd-text-2)' }}>
                    {value.body}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
