'use client'

/* ── Process ──────────────────────────────────────────────────────────────────
   Desktop: the section pins for ~5 screens and scroll flies a camera through
   five stations (gl/process-flight). The overlay swaps step number, title
   (char by char) and body as each station is reached.
   Touch / reduced motion / narrow: no pin, no GL — a plain numbered list. The
   list is also the server-rendered markup, so the copy is always in the HTML. */

import * as React from 'react'
import dynamic from 'next/dynamic'
import { cn } from '@/lib/utils'
import { PROCESS } from '@/lib/home-v3'
import { env, initInput } from '../core/store'
import { Deferred } from '../core/deferred'
import { Kicker, KineticHeading, Reveal, Sphere, WRAP, gsap, ScrollTrigger } from '../core/ui'

const STATION_COUNT = 5

/** Scroll progress 0..1 → camera path 0..1 with a dwell at every station. */
function pathParam(p: number) {
  const n = STATION_COUNT - 1
  const x = Math.min(Math.max(p, 0), 1) * n
  const i = Math.min(Math.floor(x), n - 1)
  const f = x - i
  const s = f * f * f * (f * (f * 6 - 15) + 10) // smootherstep: slow at stations
  return (i + s) / n
}

const ProcessFlight = dynamic(() => import('../gl/process-flight').then((m) => m.ProcessFlight), { ssr: false })

/** Title that swaps char by char: old chars leave upward, new ones rise in. */
function SwapTitle({ text, className }: { text: string; className?: string }) {
  const ref = React.useRef<HTMLSpanElement>(null)
  const [shown, setShown] = React.useState(text)
  React.useEffect(() => {
    if (text === shown) return
    const el = ref.current
    const chars = el ? Array.from(el.querySelectorAll('.hx-char')) : []
    if (!chars.length || env.reduced) return setShown(text)
    const tw = gsap.to(chars, { yPercent: -115, duration: 0.32, ease: 'power3.in', stagger: 0.012, onComplete: () => setShown(text) })
    return () => {
      tw.kill()
    }
  }, [text, shown])
  React.useLayoutEffect(() => {
    const el = ref.current
    if (!el || env.reduced) return
    gsap.fromTo(el.querySelectorAll('.hx-char'), { yPercent: 115 }, { yPercent: 0, duration: 0.7, ease: 'expo.out', stagger: 0.018 })
  }, [shown])
  return (
    <span ref={ref} className={cn('hx-line-mask', className)} aria-live="polite">
      {Array.from(shown).map((c, i) => (
        <span key={`${shown}-${i}`} className="hx-char">
          {c === ' ' ? ' ' : c}
        </span>
      ))}
    </span>
  )
}

function PinnedProcess() {
  const section = React.useRef<HTMLElement>(null)
  const stage = React.useRef<HTMLDivElement>(null)
  const path = React.useRef(0)
  const body = React.useRef<HTMLParagraphElement>(null)
  const ball = React.useRef<HTMLSpanElement>(null)
  const fill = React.useRef<HTMLSpanElement>(null)
  const [active, setActive] = React.useState(0)

  React.useEffect(() => {
    const sec = section.current
    const st = stage.current
    if (!sec || !st) return
    const trig = ScrollTrigger.create({
      trigger: sec,
      start: 'top top',
      end: () => `+=${window.innerHeight * 4.5}`,
      pin: st,
      scrub: true,
      invalidateOnRefresh: true,
      onUpdate: (self) => {
        const u = pathParam(self.progress)
        path.current = u
        const i = Math.round(u * (STATION_COUNT - 1))
        setActive((a) => (a === i ? a : i))
        if (ball.current) ball.current.style.top = `${u * 100}%`
        if (fill.current) fill.current.style.transform = `scaleY(${u})`
      },
    })
    return () => trig.kill()
  }, [])

  React.useLayoutEffect(() => {
    if (!body.current || env.reduced) return
    gsap.fromTo(body.current, { opacity: 0, y: 18, filter: 'blur(6px)' }, { opacity: 1, y: 0, filter: 'blur(0px)', duration: 0.8, ease: 'expo.out', delay: 0.2 })
  }, [active])

  const step = PROCESS[active]
  return (
    <section ref={section} className="hx-dark relative" aria-labelledby="process-title">
      <div ref={stage} className="relative h-[100svh] overflow-hidden">
        <Deferred className="absolute inset-0">
          <ProcessFlight path={path} />
        </Deferred>
        {/* legibility bed on the text side */}
        <div className="pointer-events-none absolute inset-y-0 left-0 w-[55%] bg-gradient-to-r from-[#0F0E12]/85 via-[#0F0E12]/40 to-transparent" />

        <div className={cn(WRAP, 'pointer-events-none relative flex h-full flex-col justify-between py-24 md:py-28')}>
          <div>
            <Kicker>Our process</Kicker>
            <KineticHeading
              text={'From discovery to delivery\nand beyond'}
              className="hx-h2 mt-5 max-w-[16ch] text-[var(--hx-ink)]"
              proximity={false}
            />
          </div>

          <div className="grid max-w-[34rem] gap-5">
            <div className="flex items-end gap-6">
              <span className="hx-mono text-[clamp(4.5rem,9vw,8.5rem)] font-light leading-[0.8] tracking-[-0.06em] text-[var(--hx-cyan)]" aria-hidden>
                <SwapTitle text={`0${active + 1}`} />
              </span>
              <span className="hx-label pb-2">/ 0{PROCESS.length}</span>
            </div>
            <h3 id="process-title" className="hx-h3 mb-0 text-[clamp(1.8rem,3vw,2.8rem)] text-[var(--hx-ink)]">
              <SwapTitle text={step.title} />
            </h3>
            <p ref={body} className="hx-lead mb-0">
              {step.body}
            </p>
          </div>
        </div>

        {/* progress rail */}
        <div className="pointer-events-none absolute bottom-24 right-6 top-24 hidden w-40 md:right-10 lg:block" aria-hidden>
          <span className="absolute right-[7px] top-0 h-full w-px bg-white/15" />
          <span ref={fill} className="absolute right-[7px] top-0 h-full w-px origin-top scale-y-0 bg-[var(--hx-cyan)]" />
          <span ref={ball} className="absolute right-0 -translate-y-1/2" style={{ top: 0 }}>
            <Sphere className="h-[15px] w-[15px] shadow-[0_0_24px_rgba(20,200,204,.7)]" />
          </span>
          {PROCESS.map((s, i) => (
            <span
              key={s.title}
              className={cn(
                'hx-label absolute right-7 -translate-y-1/2 whitespace-nowrap transition-[color,opacity] duration-500',
                i === active ? 'text-[var(--hx-ink)] opacity-100' : 'opacity-50'
              )}
              style={{ top: `${(i / (PROCESS.length - 1)) * 100}%` }}
            >
              {s.title}
            </span>
          ))}
        </div>
      </div>
      {/* the steps as text, for assistive tech (the overlay above is visual) */}
      <ol className="sr-only">
        {PROCESS.map((s) => (
          <li key={s.title}>
            {s.title}: {s.body}
          </li>
        ))}
      </ol>
    </section>
  )
}

function ListProcess() {
  return (
    <section className="hx-dark relative py-24 md:py-32" aria-labelledby="process-title-list">
      <div className={WRAP}>
        <Kicker>Our process</Kicker>
        <KineticHeading text={'From discovery to delivery\nand beyond'} className="hx-h2 mt-5 max-w-[16ch]" proximity={false} />
        <ol id="process-title-list" className="m-0 mt-14 grid list-none gap-0 p-0">
          {PROCESS.map((s, i) => (
            <li key={s.title} className="relative border-t border-[var(--hx-line)] py-8 pl-16 md:pl-28">
              <Reveal>
                <span className="hx-mono absolute left-0 top-8 text-3xl font-light text-[var(--hx-cyan)] md:text-5xl">0{i + 1}</span>
                <h3 className="hx-h3 mb-0">{s.title}</h3>
                <p className="hx-lead mb-0 mt-2">{s.body}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

export function ProcessSection() {
  const [pinned, setPinned] = React.useState(false)
  React.useEffect(() => {
    initInput()
    const mq = window.matchMedia('(min-width: 1024px)')
    const update = () => setPinned(mq.matches && !env.touch && !env.reduced)
    update()
    mq.addEventListener('change', update)
    return () => mq.removeEventListener('change', update)
  }, [])
  React.useEffect(() => {
    // pin spacing changes the page height — let every other trigger re-measure
    const id = requestAnimationFrame(() => ScrollTrigger.refresh())
    return () => cancelAnimationFrame(id)
  }, [pinned])
  return pinned ? <PinnedProcess /> : <ListProcess />
}
