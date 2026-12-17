'use client'

/* ── Hero ─────────────────────────────────────────────────────────────────────
   A 320vh scroll stage with a sticky viewport. Act 1: headline + the chrome
   core. Act 2: the headline blows apart char by char while the core opens
   into its four bands, each labelled with a practice. Act 3: the core
   disperses into the page and the next section takes over. */

import * as React from 'react'
import { ArrowRight } from 'lucide-react'
import { HERO, STATS, DIRECTIONS } from '@/lib/home-v3'
import { HeroCore, type Anchor } from '../gl/hero-core'
import { KineticHeading, Button, Kicker, ScrambleText, WRAP, gsap, ScrollTrigger } from '../core/ui'
import { env, initInput } from '../core/store'
import { Deferred } from '../core/deferred'
import { cn } from '@/lib/utils'

export function HeroSection({ onReady }: { onReady?: () => void }) {
  const stage = React.useRef<HTMLElement>(null)
  const title = React.useRef<HTMLDivElement>(null)
  const copy = React.useRef<HTMLDivElement>(null)
  const labels = React.useRef<(HTMLDivElement | null)[]>([])
  const cue = React.useRef<HTMLDivElement>(null)
  const progress = React.useRef(0)
  const anchors = React.useRef<Anchor[]>([])

  React.useEffect(() => {
    initInput()
    const el = stage.current
    if (!el) return

    const st = ScrollTrigger.create({
      trigger: el,
      start: 'top top',
      end: 'bottom bottom',
      onUpdate: (s) => (progress.current = s.progress),
    })

    // headline + copy scatter: chars fly off on their own 3D vectors and blur out
    const ctx = gsap.context(() => {
      if (env.reduced) return
      // the inner glyph layer: the outer .hx-char belongs to the entrance + cursor
      const chars = title.current?.querySelectorAll<HTMLElement>('h1 .hx-glyph') ?? []
      const tl = gsap.timeline({
        scrollTrigger: { trigger: el, start: 'top top', end: '26% top', scrub: 0.6 },
      })
      tl.to(
        chars,
        {
          x: () => gsap.utils.random(-260, 260),
          y: () => gsap.utils.random(-320, -40),
          z: () => gsap.utils.random(-200, 300),
          rotate: () => gsap.utils.random(-90, 90),
          rotateX: () => gsap.utils.random(-120, 120),
          opacity: 0,
          filter: 'blur(6px)',
          ease: 'power2.in',
          stagger: { each: 0.006, from: 'random' },
        },
        0
      )
      tl.to(copy.current, { y: -80, opacity: 0, ease: 'power2.in' }, 0)
      tl.to(title.current?.querySelector('.hx-label') ?? {}, { opacity: 0 }, 0)
      tl.to(cue.current, { opacity: 0 }, 0)
    }, el)

    // band labels ride the projected band positions
    const tick = () => {
      const a = anchors.current
      const p = progress.current
      const vis =
        Math.min(1, Math.max(0, (p - 0.36) / 0.12)) * (1 - Math.min(1, Math.max(0, (p - 0.74) / 0.08)))
      if (a.length < 4) return
      // one column to the right of the widest band, rows kept at least GAP apart
      // (projected band centres can sit closer than a label is tall)
      const GAP = 118
      const x = Math.max(...a.map((p) => p.x)) + 12
      const ys = a.map((p) => p.y)
      const mid = (ys[0] + ys[ys.length - 1]) / 2
      const span = Math.max(ys[ys.length - 1] - ys[0], GAP * (ys.length - 1))
      labels.current.forEach((l, i) => {
        if (!l || !a[i]) return
        const y = mid - span / 2 + (span / (ys.length - 1)) * i
        l.style.transform = `translate3d(${x}px, ${y}px, 0) translateY(-50%)`
        l.style.opacity = String(vis)
        l.style.setProperty('--line', String(vis))
      })
    }
    gsap.ticker.add(tick)
    return () => {
      st.kill()
      ctx.revert()
      gsap.ticker.remove(tick)
    }
  }, [])

  return (
    <section ref={stage} className="relative h-[320vh]" aria-label="Introduction">
      <div className="hx-sticky sticky top-0 h-[100svh] overflow-hidden">
        <Deferred className="absolute inset-0" ahead={1} behind={2}>
          <HeroCore progress={progress} anchors={anchors} onReady={onReady} className="absolute inset-0" />
        </Deferred>
        {/* narrow screens: the core sits behind the type, so give the type a calm bed */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[72%] bg-gradient-to-t from-[var(--hx-bg)] via-[var(--hx-bg)]/85 to-transparent md:hidden" />

        {/* the four practices, pinned to the opening bands */}
        <div className="pointer-events-none absolute inset-0 hidden md:block" aria-hidden>
          {DIRECTIONS.map((d, i) => (
            <div
              key={d.key}
              ref={(n) => void (labels.current[i] = n)}
              className="absolute left-0 top-0 flex items-center gap-4 opacity-0 will-change-transform"
            >
              <span className="h-px w-16 origin-left bg-[var(--hx-ink)]" style={{ transform: 'scaleX(var(--line, 0))' }} />
              <div className="w-56">
                <p className="hx-label mb-1 max-w-none">0{i + 1}</p>
                <p className="mb-0 max-w-none text-xl font-medium leading-tight tracking-[-0.02em]">{d.label}</p>
                <p className="mb-0 mt-1 max-w-none text-[13px] leading-snug text-[var(--hx-ink-2)]">{d.body}</p>
              </div>
            </div>
          ))}
        </div>

        <div className={cn(WRAP, 'pointer-events-none relative flex h-full flex-col justify-end pb-10 pt-28 md:justify-center md:pb-0')}>
          <div ref={title} className="[perspective:900px]">
            <Kicker className="mb-6">{HERO.kicker}</Kicker>
            <KineticHeading
              as="h1"
              immediate
              delay={350}
              text={'We build the\nmachinery your\nbusiness runs on'}
              className="hx-mega pointer-events-auto max-w-[13ch]"
              base={{ wght: 480, wdth: 80 }}
              peak={{ wght: 800, wdth: 100 }}
            />
          </div>
          <div ref={copy} className="pointer-events-auto mt-8 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
            <div className="max-w-md">
              <p className="hx-lead mb-5 md:mb-6">{HERO.body}</p>
              <div className="flex flex-wrap items-center gap-3">
                <Button href={HERO.primary.href} variant="violet">
                  {HERO.primary.label}
                  <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
                </Button>
                <Button href={HERO.secondary.href} variant="ghost" className="hidden sm:inline-flex">
                  {HERO.secondary.label}
                </Button>
              </div>
              {/* short phones (SE): the note is the first thing to give way */}
              <p className="hx-label mb-0 mt-4 hidden max-w-none [@media(min-height:740px)]:block">{HERO.note}</p>
            </div>
            <dl className="grid grid-cols-4 gap-3 sm:gap-5 md:gap-8 [&_dt]:truncate">
              {STATS.map((s) => (
                <div key={s.label} className="flex flex-col-reverse">
                  <dt className="hx-label mt-1">{s.label}</dt>
                  <dd className="hx-mono m-0 text-2xl tabular-nums md:text-3xl">
                    <ScrambleText text={`${s.value}${s.suffix}`} />
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        <div
          ref={cue}
          className="hx-label pointer-events-none absolute bottom-6 left-1/2 hidden -translate-x-1/2 items-center gap-3 md:flex"
          aria-hidden
        >
          <span className="relative block h-8 w-px overflow-hidden bg-[var(--hx-line)]">
            <span className="hx-cue absolute inset-x-0 top-0 h-1/2 bg-[var(--hx-ink)]" />
          </span>
          Scroll to open the machine
        </div>
      </div>
    </section>
  )
}
