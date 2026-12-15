'use client'

import * as React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, ArrowUpRight, Check, Play, Plus } from 'lucide-react'
import { cn } from '@/lib/utils'
import { HERO, STATS, TESTIMONIALS, PROBLEM, SOLUTION, INDUSTRIES, FAQS, CTA } from '@/lib/home-v2'
import { CountUp, EASE, Kicker, MagneticLink, Reveal, Sphere, useSpotlight, gsap, ScrollTrigger } from './kit'

const WRAP = 'mx-auto w-full max-w-7xl px-6'
const H2 = 'mb-0 text-balance text-[2rem] font-medium leading-[1.1] tracking-[-0.02em] text-[var(--hv-ink)] md:text-[2.75rem]'

/* ── Hero ─────────────────────────────────────────────────────────────────── */

export function Hero() {
  const video = React.useRef<HTMLVideoElement>(null)
  const [playing, setPlaying] = React.useState(false)

  React.useEffect(() => {
    const v = video.current
    if (!v) return
    v.muted = true
    const show = () => setPlaying(true)
    if (v.readyState >= 2) show()
    v.addEventListener('playing', show)
    const retry = () => void v.play().catch(() => {})
    void v.play().catch(() => {
      ;['pointerdown', 'keydown', 'touchstart', 'scroll'].forEach((e) =>
        window.addEventListener(e, retry, { once: true, passive: true })
      )
    })
    return () => v.removeEventListener('playing', show)
  }, [])

  const words = HERO.title.split(' ')

  return (
    <section className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-[var(--hv-bg)]">
      {/* The scene: still first, the running machine fades in over it. */}
      <Image src={HERO.poster} alt="" fill priority sizes="100vw" className="object-cover object-[78%_center]" />
      <video
        ref={video}
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        aria-hidden
        tabIndex={-1}
        className={cn(
          'pointer-events-none absolute inset-0 h-full w-full object-cover object-[78%_center] transition-opacity duration-1000',
          playing ? 'opacity-100' : 'opacity-0'
        )}
      >
        <source src={HERO.video.webm} type="video/webm" />
        <source src={HERO.video.mp4} type="video/mp4" />
      </video>
      {/* Narrow screens crop onto the machine, so the type needs a calm bed. */}
      <div className="absolute inset-0 bg-[var(--hv-bg)]/80 md:hidden" />
      <div className="absolute inset-y-0 left-0 hidden w-[58%] bg-gradient-to-r from-[var(--hv-bg)] via-[var(--hv-bg)]/85 to-transparent md:block" />

      <div className={cn(WRAP, 'relative flex flex-1 flex-col justify-center pb-12 pt-32')}>
        <div className="max-w-[40rem]">
          <Reveal>
            <Kicker>{HERO.kicker}</Kicker>
          </Reveal>
          <h1 className="mt-6 text-[2.75rem] font-medium leading-[1.02] tracking-[-0.03em] text-[var(--hv-ink)] md:text-[4.25rem]">
            {words.map((w, i) => (
              <span key={i} className="inline-block overflow-hidden align-bottom">
                <span
                  className="hv-word inline-block"
                  style={{ animationDelay: `${120 + i * 55}ms` }}
                >
                  {w}&nbsp;
                </span>
              </span>
            ))}
          </h1>
          <Reveal delay={420}>
            <p className="mb-0 mt-6 max-w-[34rem] text-lg leading-relaxed text-[var(--hv-ink-2)]">{HERO.body}</p>
          </Reveal>
          <Reveal delay={520}>
            <div className="mt-8 flex flex-wrap items-center gap-2">
              <MagneticLink href={HERO.primary.href}>
                {HERO.primary.label}
                <ArrowRight className="h-[18px] w-[18px]" strokeWidth={1.5} />
              </MagneticLink>
              <MagneticLink href={HERO.secondary.href} variant="quiet">
                {HERO.secondary.label}
              </MagneticLink>
            </div>
            <p className="mb-0 mt-4 max-w-none text-[13px] text-[var(--hv-ink-3)]">{HERO.note}</p>
          </Reveal>
        </div>
      </div>

      <div className={cn(WRAP, 'relative pb-10')}>
        <Reveal delay={640}>
          <dl className="grid max-w-[40rem] grid-cols-4 gap-6 border-t border-[var(--hv-line)] pt-6">
            {STATS.map((s) => (
              <div key={s.label}>
                <dd className="font-mono text-2xl text-[var(--hv-ink)] md:text-[2rem]">
                  <CountUp value={s.value} suffix={s.suffix} />
                </dd>
                <dt className="mt-1 text-[13px] text-[var(--hv-ink-3)]">{s.label}</dt>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  )
}

/* ── Testimonials ─────────────────────────────────────────────────────────── */

function TiltCard({ t, index }: { t: (typeof TESTIMONIALS)[number]; index: number }) {
  const ref = React.useRef<HTMLDivElement>(null)
  const rest = index % 2 ? 'rotate(1.5deg)' : 'rotate(-1.5deg)'
  const onMove = (e: React.MouseEvent) => {
    const el = ref.current
    if (!el) return
    const r = el.getBoundingClientRect()
    const x = (e.clientX - r.left) / r.width - 0.5
    const y = (e.clientY - r.top) / r.height - 0.5
    el.style.transform = `perspective(1100px) rotateY(${x * 7}deg) rotateX(${-y * 7}deg)`
  }
  return (
    <div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={() => ref.current && (ref.current.style.transform = rest)}
      className="group relative aspect-[16/10] overflow-hidden rounded-2xl bg-[var(--hv-night-2)] transition-transform duration-500 will-change-transform"
      style={{ transform: rest, transitionTimingFunction: EASE }}
    >
      {t.video ? (
        <video src={t.video} poster={t.poster} controls playsInline className="h-full w-full object-cover" />
      ) : (
        <>
          <Image src={t.poster} alt="" fill sizes="(max-width:768px) 100vw, 50vw" className="object-cover opacity-45 transition-[transform,opacity] duration-700 group-hover:scale-[1.03] group-hover:opacity-60" />
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="flex h-16 w-16 items-center justify-center rounded-full bg-white text-[var(--hv-ink)] transition-transform duration-300 group-hover:scale-110">
              <Play className="h-5 w-5 translate-x-0.5" strokeWidth={1.5} fill="currentColor" />
            </span>
          </div>
          <span className="absolute right-4 top-4 rounded-md bg-black/50 px-2 py-1 font-mono text-[11px] text-white/80">
            Video pending
          </span>
        </>
      )}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between bg-gradient-to-t from-black/70 to-transparent p-5">
        <div>
          <p className="mb-0 max-w-none text-xl font-medium text-white">{t.name}</p>
          <p className="mb-0 max-w-none text-[13px] text-white/65">{t.role}</p>
        </div>
      </div>
    </div>
  )
}

export function Testimonials() {
  return (
    <section className="bg-[var(--hv-night)] py-24 lg:py-32">
      <div className={WRAP}>
        <Reveal>
          <Kicker light>In their words</Kicker>
          <h2 className="mb-0 mt-5 max-w-2xl text-balance text-[2rem] font-medium leading-[1.1] tracking-[-0.02em] text-white md:text-[2.75rem]">
            Hear it from the people who run on our systems
          </h2>
        </Reveal>
        <div className="mt-14 grid gap-8 md:grid-cols-2 md:gap-10">
          {TESTIMONIALS.map((t, i) => (
            <Reveal key={t.name} delay={i * 120}>
              <TiltCard t={t} index={i} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ── Problem ──────────────────────────────────────────────────────────────── */

export function Problem() {
  const list = React.useRef<HTMLUListElement>(null)

  // Each symptom starts knocked out of line and clicks straight as it scrolls in.
  React.useEffect(() => {
    const items = list.current?.querySelectorAll('li')
    if (!items?.length) return
    const ctx = gsap.context(() => {
      items.forEach((li, i) => {
        gsap.fromTo(
          li,
          { x: i % 2 ? 44 : -28, rotate: i % 2 ? 1.6 : -1.2, opacity: 0.25 },
          {
            x: 0,
            rotate: 0,
            opacity: 1,
            ease: 'none',
            scrollTrigger: { trigger: li, start: 'top 88%', end: 'top 58%', scrub: 0.6 },
          }
        )
      })
    })
    return () => ctx.revert()
  }, [])

  return (
    <section className="bg-[var(--hv-bg)] py-24 lg:py-32">
      <div className={cn(WRAP, 'grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20')}>
        <div className="lg:sticky lg:top-32 lg:self-start">
          <Reveal>
            <Kicker>The problem</Kicker>
            <h2 className={cn(H2, 'mt-5')}>{PROBLEM.title}</h2>
            <p className="mb-0 mt-5 max-w-md text-lg text-[var(--hv-ink-2)]">{PROBLEM.lead}</p>
          </Reveal>
        </div>
        <div>
          <ul ref={list} className="m-0 list-none p-0">
            {PROBLEM.symptoms.map((s, i) => (
              <li
                key={s}
                className="flex items-baseline gap-5 border-b border-[var(--hv-line)] py-6 text-xl text-[var(--hv-ink)] will-change-transform md:text-2xl"
              >
                <span className="w-6 shrink-0 font-mono text-[13px] text-[var(--hv-ink-3)]">0{i + 1}</span>
                {s}
              </li>
            ))}
          </ul>
          <Reveal>
            <p className="mb-0 mt-8 max-w-xl text-lg text-[var(--hv-ink-2)]">{PROBLEM.close}</p>
          </Reveal>
        </div>
      </div>

      <div className={cn(WRAP, 'mt-20 grid gap-4 md:grid-cols-6')}>
        {PROBLEM.fixes.map((f, i) => (
          <FixCard key={f.title} f={f} wide={i === 0 || i === 3} delay={i * 80} />
        ))}
      </div>
    </section>
  )
}

function FixCard({ f, wide, delay }: { f: { title: string; body: string }; wide: boolean; delay: number }) {
  const spot = useSpotlight<HTMLDivElement>()
  return (
    <Reveal delay={delay} className={wide ? 'md:col-span-4' : 'md:col-span-2'}>
      <div {...spot} className="hv-spot group relative h-full overflow-hidden rounded-2xl border border-[var(--hv-line)] bg-[var(--hv-surface)] p-7">
        <Sphere className="h-2.5 w-2.5 transition-transform duration-500 group-hover:translate-x-2" />
        <h3 className="mb-0 mt-8 text-xl font-medium text-[var(--hv-ink)]">{f.title}</h3>
        <p className="mb-0 mt-2 max-w-md text-[15px] leading-relaxed text-[var(--hv-ink-2)]">{f.body}</p>
      </div>
    </Reveal>
  )
}

/* ── Solution ─────────────────────────────────────────────────────────────── */

export function Solution() {
  const frame = React.useRef<HTMLDivElement>(null)

  React.useEffect(() => {
    const el = frame.current
    if (!el) return
    const ctx = gsap.context(() => {
      gsap.fromTo(
        el.querySelector('img'),
        { scale: 1.18 },
        { scale: 1, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true } }
      )
    })
    return () => ctx.revert()
  }, [])

  return (
    <section className="bg-[var(--hv-surface)] py-24 lg:py-32">
      <div className={cn(WRAP, 'grid items-center gap-12 lg:grid-cols-2 lg:gap-20')}>
        <div ref={frame} className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-[var(--hv-bg)] lg:aspect-[5/6]">
          <Image src={SOLUTION.image} alt="The inside of a precision machine: gears, rails and glass tubes working together" fill sizes="(max-width:1024px) 100vw, 50vw" className="object-cover will-change-transform" />
        </div>
        <div>
          <Reveal>
            <Kicker>{SOLUTION.kicker}</Kicker>
            <h2 className={cn(H2, 'mt-5')}>{SOLUTION.title}</h2>
            <p className="mb-0 mt-6 max-w-none text-xl font-medium text-[var(--hv-ink)]">{SOLUTION.lead}</p>
            <p className="mb-0 mt-3 max-w-xl text-lg leading-relaxed text-[var(--hv-ink-2)]">{SOLUTION.body}</p>
          </Reveal>
          <ul className="m-0 mt-8 list-none p-0">
            {SOLUTION.points.map((p, i) => (
              <Reveal as="li" key={p} delay={i * 70} className="flex items-center gap-3 border-t border-[var(--hv-line)] py-3.5 text-[17px] text-[var(--hv-ink)]">
                <Check className="h-[18px] w-[18px] shrink-0 text-[var(--hv-accent)]" strokeWidth={1.5} />
                {p}
              </Reveal>
            ))}
          </ul>
          <Reveal>
            <p className="mb-0 mt-6 max-w-none text-lg text-[var(--hv-ink-2)]">{SOLUTION.close}</p>
            <Link href={SOLUTION.link.href} className="group mt-6 inline-flex items-center gap-1.5 text-[15px] font-medium text-[var(--hv-accent)]">
              {SOLUTION.link.label}
              <ArrowRight className="h-[18px] w-[18px] transition-transform duration-300 group-hover:translate-x-1" strokeWidth={1.5} />
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

/* ── Industries ───────────────────────────────────────────────────────────── */

export function Industries() {
  return (
    <section className="bg-[var(--hv-bg)] py-24 lg:py-32">
      <div className={WRAP}>
        <Reveal>
          <Kicker>Industries</Kicker>
          <h2 className={cn(H2, 'mt-5 max-w-2xl')}>Built for businesses like yours</h2>
        </Reveal>
        <ul className="m-0 mt-14 list-none border-t border-[var(--hv-line)] p-0">
          {INDUSTRIES.map((it, i) => (
            <li key={it.href}>
              <Link href={it.href} className="hv-row group relative grid items-baseline gap-x-8 gap-y-2 border-b border-[var(--hv-line)] px-2 py-7 md:grid-cols-[3rem_1fr_1.2fr_auto] md:px-4">
                <span className="relative font-mono text-[13px] text-[var(--hv-ink-3)] transition-colors duration-300 group-hover:text-white/60">0{i + 1}</span>
                <span className="relative text-2xl font-medium text-[var(--hv-ink)] transition-[color,transform] duration-300 group-hover:translate-x-2 group-hover:text-white md:text-[1.75rem]">{it.title}</span>
                <span className="relative text-[15px] leading-relaxed text-[var(--hv-ink-2)] transition-colors duration-300 group-hover:text-white/75">{it.body}</span>
                <ArrowUpRight className="relative hidden h-6 w-6 self-center text-[var(--hv-ink-3)] transition-[color,transform] duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-white md:block" strokeWidth={1.5} />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

/* ── FAQ ──────────────────────────────────────────────────────────────────── */

export function Faq() {
  const [open, setOpen] = React.useState<number | null>(0)
  return (
    <section className="bg-[var(--hv-surface)] py-24 lg:py-32">
      <div className={cn(WRAP, 'grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20')}>
        <Reveal>
          <Kicker>FAQ</Kicker>
          <h2 className={cn(H2, 'mt-5')}>Frequently asked questions</h2>
          <p className="mb-0 mt-5 max-w-sm text-lg text-[var(--hv-ink-2)]">Everything you need to know about working with Syntecho</p>
        </Reveal>
        <div className="border-t border-[var(--hv-line)]">
          {FAQS.map((f, i) => {
            const isOpen = open === i
            return (
              <div key={f.q} className="border-b border-[var(--hv-line)]">
                <button type="button" onClick={() => setOpen(isOpen ? null : i)} aria-expanded={isOpen} className="flex w-full items-center justify-between gap-6 py-6 text-left">
                  <span className="text-xl font-medium text-[var(--hv-ink)]">{f.q}</span>
                  <Plus className={cn('h-5 w-5 shrink-0 text-[var(--hv-ink-2)] transition-transform duration-300', isOpen && 'rotate-45')} strokeWidth={1.5} />
                </button>
                <div className="grid transition-[grid-template-rows,opacity] duration-500" style={{ gridTemplateRows: isOpen ? '1fr' : '0fr', opacity: isOpen ? 1 : 0, transitionTimingFunction: EASE }}>
                  <div className="overflow-hidden">
                    <p className="mb-0 max-w-2xl pb-7 text-[17px] leading-relaxed text-[var(--hv-ink-2)]">{f.a}</p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

/* ── Closing CTA ──────────────────────────────────────────────────────────── */

export function Closing() {
  React.useEffect(() => {
    // Images and the pinned rail settle after hydration; re-measure once.
    const t = setTimeout(() => ScrollTrigger.refresh(), 800)
    return () => clearTimeout(t)
  }, [])
  return (
    <section id="assessment" className="relative isolate overflow-hidden bg-[var(--hv-bg)] py-24 lg:py-32">
      <Image src={CTA.image} alt="" fill sizes="100vw" className="hidden object-cover object-right lg:block" />
      <div className="absolute inset-y-0 left-0 hidden w-[62%] bg-gradient-to-r from-[var(--hv-bg)] via-[var(--hv-bg)]/90 to-transparent lg:block" />
      <div className={cn(WRAP, 'relative')}>
        <div className="max-w-xl">
          <Reveal>
            <Kicker>{CTA.kicker}</Kicker>
            <h2 className={cn(H2, 'mt-5')}>{CTA.title}</h2>
            <p className="mb-0 mt-5 text-lg leading-relaxed text-[var(--hv-ink-2)]">{CTA.body}</p>
          </Reveal>
          {/* The site footer directly below already carries the contact form, so
              this block makes the offer and hands over to it. */}
          <Reveal delay={120} className="mt-8">
            <MagneticLink href="/contact">
              Get a free consultation
              <ArrowRight className="h-[18px] w-[18px]" strokeWidth={1.5} />
            </MagneticLink>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
