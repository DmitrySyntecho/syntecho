import type { ReactNode } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, ArrowUpRight, Check } from 'lucide-react'
import { Reveal } from '@/components/redesign/motion'
import { SectionHead } from '@/components/redesign/kit/section-head'
import { iconFor, iconsForList, iconSrc } from '@/lib/icon-for'
import { sceneSrc } from '@/lib/scenes'

/* ────────────────────────────────────────────────────────────────
   Building blocks for inner pages. Every block is a full-width band
   with a tone: 'white' | 'paper' (light) or 'dark' (ink).
   Keep the rhythm: light bands dominate, one dark band in between.
   ──────────────────────────────────────────────────────────────── */

export type Tone = 'white' | 'paper' | 'dark'
const toneClass: Record<Tone, string> = { white: 'rd-white', paper: 'rd-paper', dark: 'rd-dark' }

export function Section({
  tone = 'white',
  id,
  kicker,
  title,
  lead,
  aside,
  children,
  className = '',
}: {
  tone?: Tone
  id?: string
  kicker?: ReactNode
  title?: ReactNode
  lead?: ReactNode
  aside?: ReactNode
  children?: ReactNode
  className?: string
}) {
  return (
    <section id={id} className={`rd ${toneClass[tone]} py-24 md:py-28 ${className}`}>
      <div className="rd-container flex flex-col gap-12 md:gap-14">
        {title && <SectionHead kicker={kicker} title={title} lead={lead} aside={aside} dark={tone === 'dark'} />}
        {children}
      </div>
    </section>
  )
}

/** Our flat icon on an ink tile. `icon` = name in public/icons/home, else picked from the text. */
export function IconTile({ icon, size = 64, title, text }: { icon?: string; size?: number; title?: string; text?: string }) {
  const name = icon ?? (iconFor(title) !== 'custom' ? iconFor(title) : iconFor(text))
  return (
    <span className="rd-icon" style={{ width: size, height: size }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={iconSrc(name)} alt="" width={Math.round(size * 0.7)} height={Math.round(size * 0.7)} />
    </span>
  )
}

export type Feature = { title: string; description?: ReactNode; icon?: string; href?: string }

/** Cards with an icon, title and text. 2, 3 or 4 columns. */
export function FeatureGrid({ items, cols = 3, dark = false }: { items: Feature[]; cols?: 2 | 3 | 4; dark?: boolean }) {
  const grid = cols === 4 ? 'sm:grid-cols-2 lg:grid-cols-4' : cols === 2 ? 'md:grid-cols-2' : 'sm:grid-cols-2 lg:grid-cols-3'
  const icons = iconsForList(items.map((f) => ({ title: f.title, text: typeof f.description === 'string' ? f.description : undefined, icon: f.icon })))
  return (
    <div className={`grid gap-4 ${grid}`}>
      {items.map((f, i) => {
        const col = i % cols
        const from = col === 0 ? 'left' : col === cols - 1 ? 'right' : 'up'
        const body = (
          <>
            <IconTile icon={icons[i]} size={56} />
            <div className="flex flex-col gap-2">
              <div className="flex items-start justify-between gap-3">
                <h3 className={`rd-h3 ${dark ? 'text-white' : ''} ${f.href ? 'transition-colors duration-500 group-hover:text-[color:var(--rd-accent)]' : ''}`}>{f.title}</h3>
                {f.href && <ArrowUpRight className="h-5 w-5 flex-none" style={{ color: dark ? 'var(--rd-on-dark-3)' : 'var(--rd-text-3)' }} />}
              </div>
              {f.description && (
                <div className="rd-body" style={{ color: dark ? 'var(--rd-on-dark-2)' : 'var(--rd-text-2)' }}>
                  {f.description}
                </div>
              )}
            </div>
          </>
        )
        const cls = `rd-card ${dark ? 'rd-card-dark' : 'rd-card-light'} group flex h-full flex-col gap-6 p-6`
        return (
          <Reveal key={f.title + i} from={from} delay={Math.floor(i / cols) * 0.08}>
            {f.href ? (
              <Link href={f.href} className={cls}>
                {body}
              </Link>
            ) : (
              <div className={cls}>{body}</div>
            )}
          </Reveal>
        )
      })}
    </div>
  )
}

/** Check list in one or two columns. */
export function CheckList({ items, cols = 2, dark = false }: { items: ReactNode[]; cols?: 1 | 2; dark?: boolean }) {
  return (
    <Reveal from="up" stagger={0.05} as="ul" className={`grid gap-x-10 gap-y-0 ${cols === 2 ? 'md:grid-cols-2' : ''}`}>
      {items.map((it, i) => (
        <li
          key={i}
          data-reveal-item
          className="flex items-start gap-4 border-b py-4 text-[16px] leading-snug"
          style={{ borderColor: dark ? 'var(--rd-line-dark)' : 'var(--rd-line)', color: dark ? 'var(--rd-on-dark-2)' : 'var(--rd-text)' }}
        >
          <Check className="mt-0.5 h-4 w-4 flex-none" style={{ color: dark ? 'var(--rd-signal)' : 'var(--rd-accent)' }} />
          <span>{it}</span>
        </li>
      ))}
    </Reveal>
  )
}

/** Text on one side, a scene picture (or anything) on the other. */
export function Split({
  tone = 'white',
  kicker,
  title,
  children,
  scene,
  media,
  flip = false,
}: {
  tone?: Tone
  kicker?: ReactNode
  title: ReactNode
  children?: ReactNode
  scene?: string
  media?: ReactNode
  flip?: boolean
}) {
  const dark = tone === 'dark'
  return (
    <section className={`rd ${toneClass[tone]} py-24 md:py-28`}>
      <div className="rd-container grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
        <Reveal from={flip ? 'right' : 'left'} className={`${flip ? 'lg:order-2' : ''}`}>
          {media ??
            (scene && (
              <div className="relative aspect-[4/3] overflow-hidden rounded-[20px]" style={{ boxShadow: dark ? '0 0 0 1px var(--rd-line-dark)' : '0 30px 70px -40px rgba(45,22,110,0.45)' }}>
                <Image src={sceneSrc(scene)} alt="" fill sizes="(min-width: 1024px) 560px, 100vw" className="object-cover" />
              </div>
            ))}
        </Reveal>
        <Reveal from={flip ? 'left' : 'right'} className="flex flex-col gap-6">
          {kicker && (
            <span className="rd-kicker">
              <span className="rd-shard" aria-hidden="true" />
              {kicker}
            </span>
          )}
          <h2 className={`rd-h2 ${dark ? 'text-white' : ''}`}>{title}</h2>
          <div className="rd-prose-tight flex flex-col gap-4" style={{ color: dark ? 'var(--rd-on-dark-2)' : 'var(--rd-text-2)' }}>
            {children}
          </div>
        </Reveal>
      </div>
    </section>
  )
}

export type Step = { title: string; description?: ReactNode }

/** Numbered steps with a rail that draws as you scroll (dark band). */
export function Steps({ items, dark = true }: { items: Step[]; dark?: boolean }) {
  const cols = items.length >= 5 ? 'lg:grid-cols-5' : items.length === 4 ? 'lg:grid-cols-4' : 'lg:grid-cols-3'
  return (
    <Reveal from="up" stagger={0.1} as="ol" className={`grid gap-8 sm:grid-cols-2 ${cols}`}>
      {items.map((s, i) => (
        <li key={s.title} data-reveal-item className="flex flex-col gap-4 border-t pt-6" style={{ borderColor: dark ? 'var(--rd-line-dark)' : 'var(--rd-line)' }}>
          <span className="font-mono text-[13px]" style={{ color: dark ? 'var(--rd-accent-soft)' : 'var(--rd-accent)' }}>
            {String(i + 1).padStart(2, '0')}
          </span>
          <h3 className={`rd-h3 ${dark ? 'text-white' : ''}`}>{s.title}</h3>
          {s.description && (
            <div className="rd-body" style={{ color: dark ? 'var(--rd-on-dark-2)' : 'var(--rd-text-2)' }}>
              {s.description}
            </div>
          )}
        </li>
      ))}
    </Reveal>
  )
}

/** Big numbers row. */
export function Stats({ items, dark = false }: { items: { value: string; label: string }[]; dark?: boolean }) {
  return (
    <Reveal from="up" stagger={0.08} as="dl" className={`grid grid-cols-2 gap-y-8 border-t pt-8 md:grid-cols-4 ${dark ? 'border-white/10' : 'border-[color:var(--rd-line)]'}`}>
      {items.map((s) => (
        <div key={s.label} data-reveal-item className="flex flex-col gap-1">
          <dt className="order-2 text-[14px]" style={{ color: dark ? 'var(--rd-on-dark-3)' : 'var(--rd-text-3)' }}>
            {s.label}
          </dt>
          <dd className={`order-1 text-[36px] font-medium leading-none tracking-[-0.03em] md:text-[44px] ${dark ? 'text-white' : ''}`}>{s.value}</dd>
        </div>
      ))}
    </Reveal>
  )
}

/** Closing call to action on the CTA scene. `action` is a link or a client button. */
export function CtaBand({
  kicker = 'Next step',
  title,
  text,
  action,
  secondary,
  scene = 'assessment',
}: {
  kicker?: ReactNode
  title: ReactNode
  text?: ReactNode
  action: ReactNode
  secondary?: { label: string; href: string }
  scene?: string
}) {
  return (
    <section className="rd rd-dark relative overflow-hidden">
      <div className="absolute inset-0" aria-hidden="true">
        <Image src={sceneSrc(scene)} alt="" fill sizes="100vw" className="object-cover object-right opacity-70" />
        <div className="absolute inset-0" style={{ background: 'linear-gradient(90deg, #0d0b1a 0%, rgba(13,11,26,0.94) 42%, rgba(13,11,26,0.55) 80%, rgba(13,11,26,0.4) 100%)' }} />
      </div>
      <div className="rd-container relative py-24 md:py-32">
        <Reveal from="left" className="flex max-w-[640px] flex-col gap-6">
          <span className="rd-kicker">
            <span className="rd-shard" aria-hidden="true" />
            {kicker}
          </span>
          <h2 className="rd-h2 text-white">{title}</h2>
          {text && (
            <p className="rd-lead" style={{ color: 'var(--rd-on-dark-2)' }}>
              {text}
            </p>
          )}
          <div className="flex flex-col gap-3 pt-2 sm:flex-row">
            {action}
            {secondary && (
              <Link href={secondary.href} className="rd-btn rd-btn-ghost">
                {secondary.label}
              </Link>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  )
}

/** Primary link button. */
export function CtaLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link href={href} className="rd-btn rd-btn-primary">
      {children}
      <ArrowRight className="h-4 w-4" />
    </Link>
  )
}

/** Long-form reading layout (terms, privacy, articles). */
export function Prose({ children, aside }: { children: ReactNode; aside?: ReactNode }) {
  return (
    <section className="rd rd-white py-20 md:py-24">
      <div className={`rd-container grid gap-12 ${aside ? 'lg:grid-cols-[240px_minmax(0,1fr)] lg:gap-20' : ''}`}>
        {aside && <aside className="hidden lg:block">{aside}</aside>}
        <div className="rd-prose max-w-[760px]">{children}</div>
      </div>
    </section>
  )
}
