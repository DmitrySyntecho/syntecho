'use client'

import Image from 'next/image'
import { cn } from '@/lib/utils'
import { MARQUEE_TEAM, type TeamMember } from '@/lib/careers'

/**
 * Two counter-scrolling rows of team headshots.
 *
 * The loop is seamless because each track holds exactly two copies of its row
 * and animates to -50%: at the end of the cycle copy 2 sits precisely where
 * copy 1 started, so the reset is invisible. The bottom row runs the same
 * keyframes in reverse, which makes it travel right without a second animation.
 *
 * Card width is `100cqw / --team-cards`, a share of the *container* rather than
 * the viewport — 100vw would include the scrollbar and push the page sideways.
 * That makes "six across the screen" exact rather than approximate.
 */

const half = Math.ceil(MARQUEE_TEAM.length / 2)
const ROW_TOP = MARQUEE_TEAM.slice(0, half)
const ROW_BOTTOM = MARQUEE_TEAM.slice(half)

export function TeamMarquee() {
  return (
    <div
      className="team-marquee relative w-full select-none"
      // The rows are full-bleed, so they fade out at the screen edges instead
      // of ending on a hard crop.
      style={{
        WebkitMaskImage:
          'linear-gradient(to right, transparent 0, black 6%, black 94%, transparent 100%)',
        maskImage:
          'linear-gradient(to right, transparent 0, black 6%, black 94%, transparent 100%)',
      }}
    >
      <div className="flex flex-col gap-4 md:gap-5">
        <MarqueeRow members={ROW_TOP} direction="left" duration={62} />
        <MarqueeRow members={ROW_BOTTOM} direction="right" duration={72} />
      </div>
    </div>
  )
}

function MarqueeRow({
  members,
  direction,
  duration,
}: {
  members: TeamMember[]
  direction: 'left' | 'right'
  duration: number
}) {
  return (
    <div
      className="team-marquee__viewport overflow-hidden"
      style={{ containerType: 'inline-size' }}
    >
      <div
        className={cn(
          'team-marquee__track flex w-max',
          direction === 'right' && 'team-marquee__track--reverse'
        )}
        style={{ animationDuration: `${duration}s` }}
      >
        {[...members, ...members].map((member, i) => (
          <MemberCard
            key={`${member.name}-${i}`}
            member={member}
            // The second copy exists only to make the loop seamless.
            aria-hidden={i >= members.length}
          />
        ))}
      </div>
    </div>
  )
}

function MemberCard({
  member,
  'aria-hidden': ariaHidden,
}: {
  member: TeamMember
  'aria-hidden'?: boolean
}) {
  return (
    <div
      className="shrink-0 px-1.5 md:px-2"
      // The fallback matters: without it, a missing --team-cards makes the
      // whole calc() invalid, width falls back to `auto`, and every card sizes
      // itself to its own caption — long names get wide cards and the row turns
      // into a ragged staircase.
      style={{ width: 'calc(100cqw / var(--team-cards, 6))' }}
      aria-hidden={ariaHidden}
    >
      <figure className="group relative overflow-hidden rounded-[16px] border bg-white transition-colors duration-500 hover:border-[color:var(--rd-accent)]" style={{ borderColor: 'var(--rd-line)' }}>
        {/* 5:6 matches the source exactly, so object-cover crops nothing. */}
        <div className="relative aspect-[5/6] overflow-hidden" style={{ background: 'var(--rd-paper)' }}>
          <Image
            src={member.photo}
            alt={member.name}
            fill
            sizes="(max-width: 640px) 46vw, (max-width: 768px) 32vw, (max-width: 1024px) 23vw, 17vw"
            className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
          />
          <div
            className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
            style={{
              background:
                'linear-gradient(to top, rgba(13,11,26,0.45), transparent 55%)',
            }}
          />
        </div>
        <figcaption className="px-3 py-3 md:px-4">
          <p className="mb-0 truncate text-[13px] font-medium md:text-[14px]" style={{ color: 'var(--rd-text)' }}>
            {member.name}
          </p>
          <p className="mb-0 mt-0.5 truncate font-mono text-[11px] md:text-[12px]" style={{ color: 'var(--rd-accent)' }}>
            {member.department}
          </p>
        </figcaption>
      </figure>
    </div>
  )
}
