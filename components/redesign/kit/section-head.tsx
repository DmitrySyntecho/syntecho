import type { ReactNode } from 'react'
import { Reveal } from '@/components/redesign/motion'

/** Kicker + H2 + lead, left aligned; on a dark band pass dark. */
export function SectionHead({
  kicker,
  title,
  lead,
  dark = false,
  aside,
}: {
  kicker?: ReactNode
  title: ReactNode
  lead?: ReactNode
  dark?: boolean
  aside?: ReactNode
}) {
  return (
    <div className="grid gap-6 lg:grid-cols-[1.1fr_1fr] lg:items-end lg:gap-16">
      <Reveal from="left" className="flex flex-col gap-5">
        {kicker && (
          <span className="rd-kicker">
            <span className="rd-shard" aria-hidden="true" />
            {kicker}
          </span>
        )}
        <h2 className={`rd-h2 ${dark ? 'text-white' : ''}`}>{title}</h2>
      </Reveal>
      {(lead || aside) && (
        <Reveal from="right" className="flex flex-col items-start gap-5">
          {lead && (
            <p className="rd-lead" style={{ color: dark ? 'var(--rd-on-dark-2)' : 'var(--rd-text-2)' }}>
              {lead}
            </p>
          )}
          {aside}
        </Reveal>
      )}
    </div>
  )
}
