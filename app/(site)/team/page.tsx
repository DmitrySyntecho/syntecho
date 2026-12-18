import type { Metadata } from 'next'
import Image from 'next/image'
import { Linkedin } from 'lucide-react'
import { PageHero } from '@/components/redesign/kit/page-hero'
import { Section, CtaBand, CtaLink } from '@/components/redesign/kit/blocks'
import { Reveal } from '@/components/redesign/motion'
import { TeamCertifications } from '@/components/team/team-certifications'
import { TEAM_MEMBERS } from '@/lib/team-members'

import { ogImage } from '@/lib/og'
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
    images: ogImage(pageTitle, '/team'),
    title: pageTitle,
    description: pageDescription,
    url: 'https://www.syntecho.com/team',
  },
  twitter: {
    images: ogImage(pageTitle, '/team'),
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
      <PageHero
        kicker="Our Team"
        title="Meet the Syntecho Team: The Engineers Who Lead Your Project"
        description={
          <>
            Meet the senior engineers, delivery leads, QA specialists, consultants, and
            growth operators behind Syntecho. The same people who shape discovery stay close
            through delivery, launch, and support.
          </>
        }
        bullets={[
          'Senior engineers and delivery leads visible before the project starts',
          'Cross-functional team coverage across engineering, QA, design, SEO, and growth',
          'On-site hosted profile imagery and structured team data for trust and crawlability',
        ]}
        cta={{ label: 'Talk to Our Team', href: '/contact' }}
        secondary={{ label: 'Learn About Syntecho', href: '/about' }}
        scene="team"
      />

      <Section
        tone="paper"
        title="Delivery leadership, engineering depth, and specialist support in one team"
        lead={
          <>
            Every card below is rendered from on-site team data. LinkedIn profiles and
            certification details are shown only where they exist in the source material.
          </>
        }
      >
        <div className="rd-team-track -mx-5 flex snap-x snap-mandatory gap-3 overflow-x-auto px-5 pb-2 md:mx-0 md:grid md:snap-none md:grid-cols-3 md:gap-4 md:overflow-visible md:px-0 md:pb-0 lg:grid-cols-4 xl:grid-cols-5">
          {TEAM_MEMBERS.map((member, index) => (
            <Reveal
              key={member.name}
              from="up"
              delay={Math.min((index % 5) * 0.06, 0.24)}
              className="relative z-0 w-[76%] flex-none snap-start hover:z-30 focus-within:z-30 has-[details[open]]:z-30 sm:w-[46%] md:w-auto"
            >
              <article className="rd-card rd-card-light flex h-full flex-col">
                <div className="relative aspect-[5/6] overflow-hidden rounded-t-[16px]" style={{ background: 'var(--rd-paper)' }}>
                  {member.image ? (
                    <Image
                      src={member.image}
                      alt={`${member.name}, ${member.role}`}
                      fill
                      className="object-cover"
                      style={{ objectPosition: member.imageObjectPosition ?? 'center top' }}
                      sizes="(min-width: 1280px) 20vw, (min-width: 1024px) 25vw, (min-width: 768px) 33vw, 76vw"
                      priority={index < 6}
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center" style={{ background: 'var(--rd-ink)' }}>
                      <span className="font-mono text-[36px] tracking-[0.14em] text-white/90">
                        {getInitials(member.name)}
                      </span>
                    </div>
                  )}
                </div>

                <div className="flex flex-1 flex-col gap-3 p-5">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex flex-col gap-1.5">
                      <h3 className="text-[17px] font-medium leading-snug tracking-[-0.01em]">{member.name}</h3>
                      <p className="text-[14px] leading-relaxed" style={{ color: 'var(--rd-accent)' }}>
                        {member.role}
                      </p>
                    </div>
                    {member.linkedinUrl ? (
                      <a
                        href={member.linkedinUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${member.name} on LinkedIn`}
                        className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[12px] transition-colors hover:text-[color:var(--rd-accent)]"
                        style={{ boxShadow: '0 0 0 1px var(--rd-line) inset', color: 'var(--rd-text-2)' }}
                      >
                        <Linkedin className="h-4 w-4" />
                      </a>
                    ) : null}
                  </div>

                  {member.yearsOfExperience ? (
                    <p className="text-[15px]" style={{ color: 'var(--rd-text-2)' }}>
                      {getExperienceLabel(member.yearsOfExperience)}
                    </p>
                  ) : null}

                  <TeamCertifications
                    certificates={member.certifications}
                    memberName={member.name}
                  />
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Section>

      <CtaBand
        kicker="Work With Syntecho"
        title="Need a team that stays accountable after discovery?"
        text={
          <>
            Speak with Syntecho about your roadmap, architecture, delivery model, or support
            needs and we&apos;ll connect you with the right people from the team.
          </>
        }
        action={<CtaLink href="/contact">Book a Call</CtaLink>}
        secondary={{ label: 'See Recent Work', href: '/work' }}
        scene="team"
      />
    </>
  )
}
