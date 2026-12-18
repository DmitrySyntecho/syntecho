'use client'

import type { ReactNode } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { ArrowRight, Check, ChevronRight } from 'lucide-react'
import { sceneForPath, sceneSrc } from '@/lib/scenes'

export type HeroCrumb = { label: string; href?: string }

export type PageHeroProps = {
  title: ReactNode
  description?: ReactNode
  kicker?: ReactNode
  crumbs?: HeroCrumb[]
  bullets?: string[]
  /** Primary action: a link or a click handler (e.g. open the quote form). */
  cta?: { label: string; href?: string; onClick?: () => void }
  secondary?: { label: string; href: string; icon?: ReactNode }
  microcopy?: string
  /** Scene picture name in public/images/scenes; defaults to the one for the current path. */
  scene?: string | null
  /** Replaces the scene picture (cards, forms, stats). */
  aside?: ReactNode
  /** Extra content below the scene picture. */
  asideBelow?: ReactNode
  children?: ReactNode
}

/**
 * Inner-page hero in the homepage language: ink band, mono kicker with the
 * logo shard, H1 (the global heading guard keeps it within 3 lines), lead,
 * checks, one violet action, and a Higgsfield scene framed on the right.
 */
export function PageHero({
  title,
  description,
  kicker,
  crumbs,
  bullets,
  cta,
  secondary,
  microcopy,
  scene,
  aside,
  asideBelow,
  children,
}: PageHeroProps) {
  const pathname = usePathname() || '/'
  const sceneName = scene === null ? null : scene ?? sceneForPath(pathname)

  return (
    <section className="rd rd-dark relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div
          className="absolute -right-40 -top-40 h-[560px] w-[560px] rounded-full opacity-60"
          style={{ background: 'radial-gradient(closest-side, rgba(124,58,237,0.35), rgba(124,58,237,0))' }}
        />
      </div>

      <div className="rd-container relative pt-[124px] pb-16 md:pt-[148px] md:pb-24">
        {crumbs && crumbs.length > 1 && (
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify({
                '@context': 'https://schema.org',
                '@type': 'BreadcrumbList',
                itemListElement: crumbs.map((c, i) => ({
                  '@type': 'ListItem',
                  position: i + 1,
                  name: c.label,
                  ...(c.href ? { item: `https://www.syntecho.com${c.href}` } : {}),
                })),
              }),
            }}
          />
        )}
        {crumbs && crumbs.length > 1 && (
          <nav aria-label="Breadcrumb" className="rd-in mb-8 flex flex-wrap items-center gap-1.5 text-[13px]" style={{ color: 'var(--rd-on-dark-3)' }}>
            {crumbs.map((c, i) => (
              <span key={i} className="flex items-center gap-1.5">
                {i > 0 && <ChevronRight className="h-3 w-3 opacity-60" />}
                {c.href ? (
                  <Link href={c.href} className="transition-colors hover:text-white">
                    {c.label}
                  </Link>
                ) : (
                  <span aria-current="page" style={{ color: 'var(--rd-on-dark-2)' }}>
                    {c.label}
                  </span>
                )}
              </span>
            ))}
          </nav>
        )}

        <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,460px)] xl:grid-cols-[minmax(0,1fr)_minmax(0,540px)] xl:gap-16">
          <div className="flex flex-col gap-6">
            {kicker && (
              <span className="rd-kicker rd-in" style={{ ['--d' as string]: '0.04s' }}>
                <span className="rd-shard" aria-hidden="true" />
                {kicker}
              </span>
            )}
            <h1 className="rd-h1 rd-hero-h1 rd-in text-white" style={{ ['--d' as string]: '0.1s' }}>
              {title}
            </h1>
            {description && (
              <div className="rd-lead rd-in max-w-[600px]" style={{ ['--d' as string]: '0.18s', color: 'var(--rd-on-dark-2)' }}>
                {description}
              </div>
            )}
            {bullets && bullets.length > 0 && (
              <ul className="rd-in grid gap-x-8 gap-y-3 sm:grid-cols-2" style={{ ['--d' as string]: '0.24s' }}>
                {bullets.map((b) => (
                  <li key={b} className="flex items-start gap-3 text-[15px] leading-snug" style={{ color: 'var(--rd-on-dark-2)' }}>
                    <Check className="mt-0.5 h-4 w-4 flex-none" style={{ color: 'var(--rd-signal)' }} />
                    {b}
                  </li>
                ))}
              </ul>
            )}
            {(cta || secondary) && (
              <div className="rd-in flex flex-col gap-3 pt-2 sm:flex-row sm:items-center" style={{ ['--d' as string]: '0.3s' }}>
                {cta &&
                  (cta.href ? (
                    <Link href={cta.href} className="rd-btn rd-btn-primary">
                      {cta.label}
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  ) : (
                    <button type="button" onClick={cta.onClick} className="rd-btn rd-btn-primary">
                      {cta.label}
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  ))}
                {secondary && (
                  <Link href={secondary.href} className="rd-btn rd-btn-ghost">
                    {secondary.icon}
                    {secondary.label}
                  </Link>
                )}
              </div>
            )}
            {microcopy && (
              <p className="rd-in text-[14px]" style={{ ['--d' as string]: '0.34s', color: 'var(--rd-on-dark-3)' }}>
                {microcopy}
              </p>
            )}
            {children}
          </div>

          <div className="rd-in flex flex-col gap-5" style={{ ['--d' as string]: '0.22s' }}>
            {aside ??
              (sceneName && (
                <div
                  className={`relative overflow-hidden rounded-[22px] ${asideBelow ? 'aspect-[16/10]' : 'aspect-[4/3]'}`}
                  style={{ boxShadow: '0 0 0 1px rgba(255,255,255,0.08), 0 40px 100px -40px rgba(124,58,237,0.55)' }}
                >
                  <Image src={sceneSrc(sceneName)} alt="" fill priority sizes="(min-width: 1280px) 540px, (min-width: 1024px) 460px, 100vw" className="object-cover" />
                </div>
              ))}
            {asideBelow}
          </div>
        </div>
      </div>
    </section>
  )
}
