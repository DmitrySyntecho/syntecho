'use client'

/* ── Proof, solution, services, marquee ───────────────────────────────────────
   Proof: the testimonial slots are glass shards that assemble as they scroll
   in (videos drop in when the files arrive — never an invented quote).
   Solution: loose parts → a running mechanism, told by particles morphing
   from one photograph into the other as you scroll.
   Services: a pinned horizontal gallery inside the vertical scroll; every
   card is liquid glass that ripples under the cursor and bends with speed. */

import * as React from 'react'
import Link from 'next/link'
import { ArrowUpRight, Check, Play } from 'lucide-react'
import { TESTIMONIALS, SOLUTION, SERVICES } from '@/lib/home-v3'
import { ShatterImage } from '../gl/shatter-image'
import { ParticleImage } from '../gl/particle-image'
import { LiquidRail } from '../gl/liquid-rail'
import { KineticHeading, Kicker, Reveal, Button, VelocityStretch, WRAP, gsap, ScrollTrigger } from '../core/ui'
import { env, scroll, initInput } from '../core/store'
import { Deferred } from '../core/deferred'
import { cn } from '@/lib/utils'

/* ── Velocity marquee ───────────────────────────────────────────────────── */

export function Marquee({ words, className }: { words: string[]; className?: string }) {
  const track = React.useRef<HTMLDivElement>(null)
  React.useEffect(() => {
    initInput()
    const el = track.current
    if (!el || env.reduced) return
    let x = 0
    let dir = -1
    let skew = 0
    const tick = (_t: number, dtMs: number) => {
      const v = scroll.v
      if (Math.abs(v) > 0.5) dir = v > 0 ? -1 : 1
      const speed = 40 + Math.min(Math.abs(v) * 18, 900)
      x += dir * speed * (Math.min(dtMs, 50) / 1000)
      const half = el.scrollWidth / 2
      if (x <= -half) x += half
      if (x > 0) x -= half
      skew += (Math.max(-12, Math.min(12, -v * 0.35)) - skew) * 0.1
      el.style.transform = `translate3d(${x}px,0,0) skewX(${skew}deg)`
    }
    gsap.ticker.add(tick)
    return () => gsap.ticker.remove(tick)
  }, [])
  const row = (k: string) =>
    words.map((w, i) => (
      <span key={k + i} className="flex items-center gap-[0.25em] pr-[0.25em]">
        <span>{w}</span>
        <span className="hv-sphere inline-block h-[0.32em] w-[0.32em] rounded-full" />
      </span>
    ))
  return (
    <div className={cn('relative z-10 overflow-hidden py-6', className)} aria-hidden>
      <VelocityStretch amount={0.6}>
        <div ref={track} className="hx-h1 flex w-max whitespace-nowrap will-change-transform">
          {row('a')}
          {row('b')}
        </div>
      </VelocityStretch>
    </div>
  )
}

/* ── Proof ──────────────────────────────────────────────────────────────── */

export function ProofSection() {
  const sec = React.useRef<HTMLElement>(null)
  const assemble = React.useRef(0)
  React.useEffect(() => {
    const el = sec.current
    if (!el) return
    const st = ScrollTrigger.create({
      trigger: el,
      start: 'top 85%',
      end: 'center 55%',
      scrub: true,
      onUpdate: (s) => (assemble.current = s.progress),
    })
    return () => st.kill()
  }, [])
  return (
    <section ref={sec} className="relative z-10 py-24 md:py-40" aria-labelledby="proof-h">
      <div className={WRAP}>
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <Kicker>Client stories</Kicker>
            <span id="proof-h" className="sr-only">Client stories</span>
            <KineticHeading text={'In their\nown words'} className="hx-h2 mt-6" />
          </div>
          <Reveal className="md:col-span-6 md:col-start-7 md:pt-16">
            <p className="hx-lead mb-0">
              Operators who replaced spreadsheets and swivel-chair work with one connected system — on camera, unscripted.
            </p>
          </Reveal>
        </div>
        <div className="mt-14 grid gap-6 md:grid-cols-2 md:gap-10">
          {TESTIMONIALS.map((t, i) => (
            <figure key={t.name} className={cn('m-0', i === 1 && 'md:mt-24')}>
              <div
                className="relative aspect-[16/11] rounded-[22px]"
                data-cursor={t.video ? 'play' : 'lens'}
                data-cursor-label={t.video ? 'Play' : undefined}
              >
                {t.video ? (
                  <video src={t.video} poster={t.poster} controls playsInline className="h-full w-full rounded-[22px] object-cover" />
                ) : (
                  <>
                    <Deferred className="absolute inset-0">
                      <ShatterImage src={t.poster} assemble={assemble} className="absolute inset-0" alt="" />
                    </Deferred>
                    <div className="pointer-events-none absolute inset-x-4 bottom-4 z-[3] flex items-center justify-between gap-4 rounded-2xl bg-[#0F0E12]/80 px-5 py-4 text-[#F3F1EC] backdrop-blur-md">
                      <span className="flex items-center gap-3">
                        <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#F3F1EC]/10">
                          <Play className="h-4 w-4" strokeWidth={1.5} />
                        </span>
                        <span className="text-[15px]">Video testimonial — coming soon</span>
                      </span>
                      <span className="hx-label !text-[#F3F1EC]/50">0{i + 1}</span>
                    </div>
                  </>
                )}
              </div>
              <figcaption className="mt-5 flex items-baseline justify-between border-t border-[var(--hx-line)] pt-4">
                <span className="hx-h3">{t.name}</span>
                <span className="hx-label">{t.role}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ── Solution ───────────────────────────────────────────────────────────── */

export function SolutionSection() {
  const sec = React.useRef<HTMLElement>(null)
  const morph = React.useRef(0)
  const list = React.useRef<HTMLUListElement>(null)
  React.useEffect(() => {
    const el = sec.current
    if (!el) return
    const st = ScrollTrigger.create({
      trigger: el,
      start: 'top 30%',
      end: 'bottom 80%',
      scrub: true,
      // hold each picture, then cross over fast in the middle — a half-morph
      // is a cloud, so it shouldn't linger there
      onUpdate: (s) => {
        const t = Math.min(1, Math.max(0, (s.progress - 0.35) / 0.3))
        morph.current = t * t * (3 - 2 * t)
      },
    })
    // each point checks itself off as it reaches the middle of the screen
    const items = list.current ? Array.from(list.current.children) : []
    const sts = items.map((li) =>
      ScrollTrigger.create({ trigger: li, start: 'top 65%', onEnter: () => li.classList.add('is-on'), onLeaveBack: () => li.classList.remove('is-on') })
    )
    return () => {
      st.kill()
      sts.forEach((s) => s.kill())
    }
  }, [])
  return (
    <section ref={sec} className="relative z-10 py-24 md:py-40" aria-labelledby="sol-h">
      <div className={cn(WRAP, 'grid gap-12 md:grid-cols-12 md:gap-8')}>
        <div className="md:col-span-5">
          <Kicker>{SOLUTION.kicker}</Kicker>
          <span id="sol-h" className="sr-only">{SOLUTION.title}</span>
          <KineticHeading text={SOLUTION.title} className="hx-h2 mt-6" />
          <Reveal>
            <p className="mb-0 mt-8 max-w-none text-2xl font-medium tracking-[-0.02em]">{SOLUTION.lead}</p>
            <p className="hx-lead mt-3">{SOLUTION.body}</p>
          </Reveal>
          <ul ref={list} className="hx-checks mt-10 list-none p-0">
            {SOLUTION.points.map((p) => (
              <li key={p} className="flex items-center gap-4 border-t border-[var(--hx-line)] py-4 text-lg">
                <span className="hx-check flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[var(--hx-line)]">
                  <Check className="h-3.5 w-3.5" strokeWidth={2.25} />
                </span>
                {p}
              </li>
            ))}
          </ul>
          <Reveal>
            <p className="mt-8 text-lg font-medium">{SOLUTION.close}</p>
            <div className="mt-6">
              <Button href={SOLUTION.link.href} variant="ink">
                {SOLUTION.link.label}
                <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} />
              </Button>
            </div>
          </Reveal>
        </div>
        <div className="md:col-span-7">
          <div className="sticky top-[12vh]">
            <div className="relative aspect-[4/5] w-full" data-cursor="explore" data-cursor-label="Stir">
              <Deferred className="absolute inset-0">
                <ParticleImage
                  src="/images/home-v2/part-gears.webp"
                  toSrc={SOLUTION.image}
                  morph={morph}
                  alt="Separate machine parts assembling into one running mechanism"
                  className="absolute inset-0"
                />
              </Deferred>
            </div>
            <div className="mt-4 flex justify-between">
              <span className="hx-label">Parts</span>
              <span className="hx-label">→ one system</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ── Services ───────────────────────────────────────────────────────────── */

export function ServicesSection() {
  const sec = React.useRef<HTMLElement>(null)
  const track = React.useRef<HTMLDivElement>(null)
  const bar = React.useRef<HTMLSpanElement>(null)

  React.useEffect(() => {
    initInput()
    const mm = gsap.matchMedia()
    mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
      const el = track.current
      const s = sec.current
      if (!el || !s) return
      const distance = () => el.scrollWidth - window.innerWidth
      gsap.to(el, {
        x: () => -distance(),
        ease: 'none',
        scrollTrigger: {
          trigger: s,
          start: 'top top',
          end: () => `+=${distance()}`,
          pin: true,
          scrub: 0.9,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            if (bar.current) bar.current.style.transform = `scaleX(${self.progress})`
          },
        },
      })
    })
    return () => mm.revert()
  }, [])

  return (
    <section
      ref={sec}
      className="relative z-10 overflow-hidden py-24 lg:flex lg:h-screen lg:flex-col lg:justify-center lg:py-0"
      aria-labelledby="svc-h"
    >
      <div className={cn(WRAP, 'flex flex-wrap items-end justify-between gap-6')}>
        <div>
          <Kicker>Services</Kicker>
          <span id="svc-h" className="sr-only">Core services we offer</span>
          <KineticHeading text="Core services we offer" className="hx-h2 mt-5" />
        </div>
        <div className="hidden w-72 lg:block" aria-hidden>
          <div className="hx-label mb-2 flex justify-between">
            <span>01</span>
            <span>0{SERVICES.length}</span>
          </div>
          <span className="block h-px w-full bg-[var(--hx-line)]">
            <span ref={bar} className="block h-px w-full origin-left scale-x-0 bg-[var(--hx-ink)]" />
          </span>
        </div>
      </div>

      <div
        ref={track}
        className="hx-noscroll relative mt-12 flex gap-6 overflow-x-auto px-5 pb-2 will-change-transform [scroll-snap-type:x_mandatory] md:px-10 lg:w-max lg:overflow-visible lg:pr-[20vw] lg:[scroll-snap-type:none]"
      >
        <Deferred className="pointer-events-none absolute inset-0">
          <LiquidRail container={track} />
        </Deferred>
        {SERVICES.map((s, i) => (
          <Link
            key={s.title}
            href={s.href}
            data-cursor="view"
            data-cursor-label="Open"
            className="group relative block w-[80vw] shrink-0 [scroll-snap-align:start] sm:w-[46vw] lg:w-[28rem]"
          >
            <div className="relative aspect-[4/5] overflow-hidden rounded-[22px] bg-[var(--hx-paper)]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img data-liquid-src src={s.image} alt="" className="absolute inset-0 h-full w-full object-cover" />
              <div
                className="absolute inset-x-0 bottom-0 z-[2] translate-y-full bg-gradient-to-t from-[#0F0E12]/85 to-transparent p-6 pt-16 transition-transform duration-700 group-hover:translate-y-0"
                style={{ transitionTimingFunction: 'var(--hx-ease)' }}
              >
                <p className="mb-0 max-w-none text-[17px] leading-relaxed text-white/90">{s.body}</p>
              </div>
              <span
                className="absolute right-5 top-5 z-[2] flex h-11 w-11 items-center justify-center rounded-full bg-[#FBFAF8] text-[#16151A] transition-transform duration-500 group-hover:rotate-45 group-hover:scale-110"
                style={{ transitionTimingFunction: 'var(--hx-ease)' }}
              >
                <ArrowUpRight className="h-[18px] w-[18px]" strokeWidth={1.5} />
              </span>
            </div>
            <div className="mt-5 flex items-baseline gap-4">
              <span className="hx-label">0{i + 1}</span>
              <h3 className="hx-h3 mb-0">{s.title}</h3>
            </div>
          </Link>
        ))}
      </div>
    </section>
  )
}
