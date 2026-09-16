import Image from 'next/image'
import { FEATURED_TEAM } from '@/lib/careers'

/**
 * The people a candidate actually deals with, shown large enough to read a
 * short bio. Separate from the marquee, which is for the whole roster at a
 * glance and carries no copy.
 */
export function TeamLeadership() {
  if (!FEATURED_TEAM.length) return null

  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {FEATURED_TEAM.map((member) => (
        <article
          key={member.name}
          className="card-light-glow flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card"
        >
          {/* 5:6 matches the source exactly, so object-cover crops nothing. */}
          <div className="relative aspect-[5/6] bg-secondary/40">
            <Image
              src={member.photo}
              alt={member.name}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
              className="object-cover"
            />
          </div>
          <div className="flex flex-1 flex-col p-6 md:p-7">
            <h3 className="mb-0 text-xl font-semibold tracking-tight text-foreground">
              {member.name}
            </h3>
            <p className="mb-0 mt-1.5 max-w-none text-xs font-semibold uppercase tracking-[0.16em] text-primary">
              {member.featured!.title}
            </p>
            <p className="mb-0 mt-4 max-w-none text-sm leading-relaxed text-muted-foreground">
              {member.featured!.bio}
            </p>
          </div>
        </article>
      ))}
    </div>
  )
}
