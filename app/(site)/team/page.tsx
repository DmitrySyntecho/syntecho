import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, CheckCircle2, Linkedin } from 'lucide-react'
import { FadeIn } from '@/components/fade-in'
import { TeamCertifications } from '@/components/team/team-certifications'
import { TEAM_MEMBERS } from '@/lib/team-members'

const pageTitle = 'Meet the Syntecho Team | Senior Engineers & Consultants'
const pageDescription =
  'Meet the people behind Syntecho: senior engineers, architects, and consultants who lead delivery from discovery to launch and support.'

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  alternates: {
    canonical: '/team',
  },
  openGraph: {
    title: pageTitle,
    description: pageDescription,
    url: 'https://www.syntecho.com/team',
  },
  twitter: {
    title: pageTitle,
    description: pageDescription,
  },
}

function getInitials(name: string) {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('')
}

function getExperienceLabel(value: string) {
  if (value.includes('+')) return `${value} years of experience`
  if (value === '1') return '1 year of experience'
  return `${value} years of experience`
}

export default function TeamPage() {
  return (
    <>
      <section className="relative overflow-hidden pt-28 pb-16 lg:pt-36 lg:pb-20">
        <div className="pointer-events-none absolute inset-0">
          <div className="grid-pattern absolute inset-0" />
          <div
            className="absolute inset-0"
            style={{
              background:
                'radial-gradient(ellipse 70% 50% at 50% 40%, oklch(0.58 0.23 290 / 0.15) 0%, transparent 70%)',
            }}
          />
        </div>
        <div className="relative mx-auto max-w-7xl px-6">
          <div className="max-w-3xl">
            <div className="flex flex-col gap-5">
              <FadeIn>
                <span className="text-sm font-medium uppercase tracking-[0.2em] text-primary">
                  Our Team
                </span>
              </FadeIn>
              <FadeIn delay={100}>
                <h1 className="mt-4 text-4xl font-bold leading-[1.05] tracking-tight text-foreground md:text-5xl lg:text-[3.35rem] text-balance">
                  Meet the Syntecho Team: The Engineers Who Lead Your Project
                </h1>
              </FadeIn>
              <FadeIn delay={180}>
                <p className="max-w-xl text-lg leading-relaxed text-muted-foreground">
                  Meet the senior engineers, delivery leads, QA specialists, consultants, and
                  growth operators behind Syntecho. The same people who shape discovery stay close
                  through delivery, launch, and support.
                </p>
              </FadeIn>
              <FadeIn delay={250}>
                <ul className="space-y-2.5">
                  {[
                    'Senior engineers and delivery leads visible before the project starts',
                    'Cross-functional team coverage across engineering, QA, design, SEO, and growth',
                    'On-site hosted profile imagery and structured team data for trust and crawlability',
                  ].map((item) => (
                    <li key={item} className="flex items-center gap-2.5 text-sm text-foreground/70">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-primary" />
                      {item}
                    </li>
                  ))}
                </ul>
              </FadeIn>
              <FadeIn delay={330}>
                <div className="pt-2 flex flex-wrap gap-4">
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/20 transition-all hover:bg-primary/90"
                  >
                    Talk to Our Team <ArrowRight className="h-4 w-4" />
                  </Link>
                  <Link
                    href="/about"
                    className="inline-flex items-center gap-2 rounded-xl border border-primary/30 px-6 py-3 text-sm font-semibold text-primary transition-all hover:bg-primary/10"
                  >
                    Learn About Syntecho
                  </Link>
                </div>
              </FadeIn>
            </div>
          </div>
        </div>
      </section>

      <section className="pb-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-8 max-w-3xl">
            <FadeIn>
              <h2 className="text-3xl font-bold text-foreground md:text-4xl text-balance">
                Delivery leadership, engineering depth, and specialist support in one team
              </h2>
            </FadeIn>
            <FadeIn delay={100}>
              <p className="mt-4 text-base leading-relaxed text-muted-foreground">
                Every card below is rendered from on-site team data. LinkedIn profiles and
                certification details are shown only where they exist in the source material.
              </p>
            </FadeIn>
          </div>

          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {TEAM_MEMBERS.map((member, index) => (
              <FadeIn
                key={member.name}
                delay={Math.min(index * 35, 240)}
                className="relative z-0 hover:z-30 focus-within:z-30"
              >
                <article className="relative z-0 flex h-full flex-col overflow-visible rounded-[1.6rem] border border-border/50 bg-card shadow-[0_24px_80px_-48px_rgba(15,23,42,0.45)] transition-transform duration-300 hover:z-20 hover:-translate-y-1 focus-within:z-20">
                  <div className="relative aspect-[5/6] overflow-hidden bg-secondary/40">
                    {member.image ? (
                        <Image
                          src={member.image}
                          alt={`${member.name}, ${member.role}`}
                          fill
                          className="object-cover"
                          style={{ objectPosition: member.imageObjectPosition ?? 'center top' }}
                          sizes="(min-width: 1280px) 33vw, (min-width: 768px) 50vw, 100vw"
                          priority={index < 6}
                        />
                    ) : (
                      <div className="flex h-full items-center justify-center bg-[linear-gradient(135deg,oklch(0.21_0.03_275),oklch(0.34_0.09_285),oklch(0.5_0.17_295))]">
                        <span className="text-5xl font-bold tracking-[0.14em] text-white/92">
                          {getInitials(member.name)}
                        </span>
                      </div>
                    )}
                  </div>

                  <div className="flex flex-1 flex-col p-5">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h3 className="text-xl font-semibold text-foreground">{member.name}</h3>
                        <p className="mt-1.5 text-sm font-semibold leading-relaxed text-primary">
                          {member.role}
                        </p>
                      </div>
                      {member.linkedinUrl ? (
                        <a
                          href={member.linkedinUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${member.name} on LinkedIn`}
                          className="mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#0A66C2]/20 bg-[#0A66C2]/8 text-[#0A66C2] transition-colors hover:border-[#0A66C2]/35 hover:bg-[#0A66C2]/12"
                        >
                          <Linkedin className="h-4 w-4" />
                        </a>
                      ) : null}
                    </div>

                    {member.yearsOfExperience ? (
                      <p className="mt-3 text-xl font-semibold tracking-tight text-foreground/88">
                        {getExperienceLabel(member.yearsOfExperience)}
                      </p>
                    ) : null}

                    <TeamCertifications
                      certificates={member.certifications}
                      memberName={member.name}
                    />
                  </div>
                </article>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section className="section-light py-20">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <FadeIn>
            <span className="text-sm font-medium uppercase tracking-[0.2em] text-primary">
              Work With Syntecho
            </span>
          </FadeIn>
          <FadeIn delay={100}>
            <h2
              className="mt-4 text-3xl font-bold md:text-4xl text-balance"
              style={{ color: 'oklch(0.15 0.02 285)' }}
            >
              Need a team that stays accountable after discovery?
            </h2>
          </FadeIn>
          <FadeIn delay={180}>
            <p
              className="mx-auto mt-4 max-w-2xl leading-relaxed"
              style={{ color: 'oklch(0.4 0.02 285)' }}
            >
              Speak with Syntecho about your roadmap, architecture, delivery model, or support
              needs and we&apos;ll connect you with the right people from the team.
            </p>
          </FadeIn>
          <FadeIn delay={260}>
            <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-xl bg-primary px-7 py-3.5 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/25 transition-all hover:bg-primary/90"
              >
                Book a Call <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/work"
                className="text-sm font-medium underline decoration-primary/30 underline-offset-4 transition-colors hover:decoration-primary"
                style={{ color: 'oklch(0.3 0.02 285)' }}
              >
                See Recent Work
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>
    </>
  )
}
