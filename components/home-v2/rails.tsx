'use client'

import * as React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { cn } from '@/lib/utils'
import { SERVICES, PROCESS } from '@/lib/home-v2'
import { Kicker, Reveal, Sphere, gsap } from './kit'

const WRAP = 'mx-auto w-full max-w-7xl px-6'
const H2 = 'mb-0 text-balance text-[2rem] font-medium leading-[1.1] tracking-[-0.02em] text-[var(--hv-ink)] md:text-[2.75rem]'

/* ── Services: a pinned horizontal rail ───────────────────────────────────────
   On desktop the section pins and vertical scroll drives the cards sideways,
   with a sphere riding a track as the progress indicator. Below lg it is a
   plain swipeable row — pinning on touch fights the browser's own scrolling. */

export function ServicesRail() {
  const section = React.useRef<HTMLElement>(null)
  const track = React.useRef<HTMLDivElement>(null)
  const ball = React.useRef<HTMLSpanElement>(null)

  React.useEffect(() => {
    const mm = gsap.matchMedia()
    mm.add('(min-width: 1024px)', () => {
      const el = track.current
      const sec = section.current
      if (!el || !sec) return
      const distance = () => el.scrollWidth - window.innerWidth
      gsap.to(el, {
        x: () => -distance(),
        ease: 'none',
        scrollTrigger: {
          trigger: sec,
          start: 'top top',
          end: () => `+=${distance()}`,
          pin: true,
          scrub: 0.8,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            if (ball.current) ball.current.style.left = `${self.progress * 100}%`
          },
        },
      })
    })
    return () => mm.revert()
  }, [])

  return (
    <section ref={section} className="overflow-hidden bg-[var(--hv-surface)] py-24 lg:flex lg:h-screen lg:flex-col lg:justify-center lg:py-0">
      <div className={cn(WRAP, 'flex flex-wrap items-end justify-between gap-6')}>
        <Reveal>
          <Kicker>Services</Kicker>
          <h2 className={cn(H2, 'mt-5')}>Core services we offer</h2>
        </Reveal>
        {/* The track the sphere rides — desktop only. */}
        <div className="relative hidden h-5 w-64 lg:block" aria-hidden>
          <span className="absolute inset-x-0 top-1/2 h-px bg-[var(--hv-ink)]/20" />
          <span ref={ball} className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2" style={{ left: '0%' }}>
            <Sphere className="h-3.5 w-3.5" />
          </span>
        </div>
      </div>

      <div
        ref={track}
        className="hv-noscroll mt-12 flex gap-5 overflow-x-auto px-6 pb-2 will-change-transform [scroll-snap-type:x_mandatory] lg:w-max lg:overflow-visible lg:pl-[max(1.5rem,calc((100vw-80rem)/2+1.5rem))] lg:pr-24 lg:[scroll-snap-type:none]"
      >
        {SERVICES.map((s, i) => (
          <Link
            key={s.title}
            href={s.href}
            className="group relative block w-[78vw] shrink-0 [scroll-snap-align:start] sm:w-[44vw] lg:w-[26rem]"
          >
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-[var(--hv-bg)]">
              <Image src={s.image} alt="" fill sizes="(max-width:640px) 78vw, (max-width:1024px) 44vw, 416px" className="object-cover transition-transform duration-700 group-hover:scale-[1.06]" />
              {/* Hover: an ink panel wipes up from the bottom with the description. */}
              <div className="absolute inset-0 flex translate-y-full flex-col justify-end bg-[var(--hv-night)]/90 p-6 transition-transform duration-500 group-hover:translate-y-0" style={{ transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)' }}>
                <p className="mb-0 max-w-none text-[17px] leading-relaxed text-white/85">{s.body}</p>
              </div>
              <span className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white text-[var(--hv-ink)] transition-transform duration-300 group-hover:rotate-45">
                <ArrowUpRight className="h-[18px] w-[18px]" strokeWidth={1.5} />
              </span>
            </div>
            <div className="mt-4 flex items-baseline gap-3">
              <span className="font-mono text-[13px] text-[var(--hv-ink-3)]">0{i + 1}</span>
              <h3 className="mb-0 text-xl font-medium text-[var(--hv-ink)]">{s.title}</h3>
            </div>
          </Link>
        ))}
      </div>
    </section>
  )
}

/* ── Process: a sphere travels the rail as you scroll ─────────────────────── */

export function ProcessRail() {
  const wrap = React.useRef<HTMLDivElement>(null)
  const [active, setActive] = React.useState(0)

  React.useEffect(() => {
    const el = wrap.current
    if (!el) return
    const ctx = gsap.context(() => {
      gsap.to({}, {
        scrollTrigger: {
          trigger: el,
          start: 'top 70%',
          end: 'bottom 55%',
          scrub: 0.6,
          onUpdate: (self) => {
            const p = self.progress
            el.style.setProperty('--p', String(p))
            setActive(Math.min(PROCESS.length - 1, Math.floor(p * PROCESS.length)))
          },
        },
      })
    })
    return () => ctx.revert()
  }, [])

  return (
    <section className="bg-[var(--hv-night)] py-24 lg:py-32">
      <div className={WRAP}>
        <Reveal>
          <Kicker light>Our process</Kicker>
          <h2 className="mb-0 mt-5 max-w-2xl text-balance text-[2rem] font-medium leading-[1.1] tracking-[-0.02em] text-white md:text-[2.75rem]">
            From discovery to delivery and beyond
          </h2>
        </Reveal>

        <div ref={wrap} className="hv-process relative mt-16">
          {/* Rail: vertical on mobile, horizontal on desktop. */}
          <span className="absolute left-[7px] top-0 h-full w-px bg-white/15 lg:left-0 lg:top-[7px] lg:h-px lg:w-full" />
          <span className="hv-process-fill absolute left-[7px] top-0 h-full w-px origin-top bg-[var(--hv-cyan)] lg:left-0 lg:top-[7px] lg:h-px lg:w-full lg:origin-left" />
          <span className="hv-process-ball absolute z-10">
            <Sphere className="h-[15px] w-[15px]" />
          </span>

          <ol className="m-0 grid list-none gap-10 p-0 pl-10 lg:grid-cols-5 lg:gap-6 lg:pl-0 lg:pt-12">
            {PROCESS.map((s, i) => (
              <li key={s.title} className={cn('transition-opacity duration-500', i <= active ? 'opacity-100' : 'opacity-40')}>
                <span className="font-mono text-[13px] text-white/50">0{i + 1}</span>
                <h3 className="mb-0 mt-2 text-xl font-medium text-white">{s.title}</h3>
                <p className="mb-0 mt-2 max-w-none text-[15px] leading-relaxed text-white/65">{s.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
