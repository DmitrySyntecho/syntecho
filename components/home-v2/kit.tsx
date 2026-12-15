'use client'

import * as React from 'react'
import Link from 'next/link'
import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { cn } from '@/lib/utils'

gsap.registerPlugin(ScrollTrigger)

/* One easing and three durations for the whole page. */
export const EASE = 'cubic-bezier(0.22, 1, 0.36, 1)'

/** Lenis smooth scroll, driven by the GSAP ticker so ScrollTrigger stays in sync. */
export function SmoothScroll() {
  React.useEffect(() => {
    const lenis = new Lenis({ duration: 1.1, smoothWheel: true })
    lenis.on('scroll', ScrollTrigger.update)
    const tick = (t: number) => lenis.raf(t * 1000)
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)
    return () => {
      gsap.ticker.remove(tick)
      lenis.destroy()
    }
  }, [])
  return null
}

/** Fade-and-rise on first view. `delay` in ms staggers siblings. */
export function Reveal({
  children,
  className,
  delay = 0,
  as: Tag = 'div',
}: {
  children: React.ReactNode
  className?: string
  delay?: number
  as?: React.ElementType
}) {
  const ref = React.useRef<HTMLElement>(null)
  const [shown, setShown] = React.useState(false)
  React.useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setShown(true)
          io.disconnect()
        }
      },
      { threshold: 0.15 }
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return (
    <Tag
      ref={ref}
      className={cn('transition-[transform,opacity] duration-700', className)}
      style={{
        transitionTimingFunction: EASE,
        transitionDelay: `${delay}ms`,
        opacity: shown ? 1 : 0,
        transform: shown ? 'none' : 'translateY(24px)',
      }}
    >
      {children}
    </Tag>
  )
}

/**
 * A figure that never renders as 0. The final value is in the markup from the
 * first paint (so SSR, slow devices and screenshots are right); once in view it
 * runs up from 60% of the target as a flourish.
 */
export function CountUp({ value, suffix = '' }: { value: number; suffix?: string }) {
  const ref = React.useRef<HTMLSpanElement>(null)
  const [n, setN] = React.useState(value)
  React.useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return
      io.disconnect()
      const from = Math.floor(value * 0.6)
      const t0 = performance.now()
      const step = (t: number) => {
        const p = Math.min((t - t0) / 1100, 1)
        setN(Math.round(from + (value - from) * (1 - Math.pow(1 - p, 3))))
        if (p < 1) requestAnimationFrame(step)
      }
      requestAnimationFrame(step)
    })
    io.observe(el)
    return () => io.disconnect()
  }, [value])
  return (
    <span ref={ref} className="tabular-nums">
      {n}
      {suffix}
    </span>
  )
}

/** Primary action that leans a few pixels toward the cursor. */
export function MagneticLink({
  href,
  children,
  variant = 'primary',
  className,
}: {
  href: string
  children: React.ReactNode
  variant?: 'primary' | 'quiet'
  className?: string
}) {
  const ref = React.useRef<HTMLAnchorElement>(null)
  const onMove = (e: React.MouseEvent) => {
    const el = ref.current
    if (!el) return
    const r = el.getBoundingClientRect()
    const x = (e.clientX - r.left - r.width / 2) * 0.18
    const y = (e.clientY - r.top - r.height / 2) * 0.28
    el.style.transform = `translate(${x}px, ${y}px)`
  }
  const reset = () => {
    if (ref.current) ref.current.style.transform = ''
  }
  return (
    <Link
      ref={ref}
      href={href}
      onMouseMove={onMove}
      onMouseLeave={reset}
      className={cn(
        'hv-btn inline-flex h-12 items-center gap-2 rounded-[10px] px-6 text-[15px] font-medium transition-[transform,background-color,color] duration-300',
        variant === 'primary'
          ? 'bg-[var(--hv-accent)] text-white hover:bg-[var(--hv-accent-deep)]'
          : 'text-[var(--hv-ink)] hover:bg-[var(--hv-ink)]/[0.06]',
        className
      )}
      style={{ transitionTimingFunction: EASE }}
    >
      {children}
    </Link>
  )
}

/** Sets --mx / --my on the element so CSS can draw a light under the cursor. */
export function useSpotlight<T extends HTMLElement>() {
  const ref = React.useRef<T>(null)
  const onMouseMove = (e: React.MouseEvent) => {
    const el = ref.current
    if (!el) return
    const r = el.getBoundingClientRect()
    el.style.setProperty('--mx', `${e.clientX - r.left}px`)
    el.style.setProperty('--my', `${e.clientY - r.top}px`)
  }
  return { ref, onMouseMove }
}

/** The signature: a small cyan glass sphere, the thing that travels the machine. */
export function Sphere({ className }: { className?: string }) {
  return <span aria-hidden className={cn('hv-sphere inline-block shrink-0 rounded-full', className)} />
}

export function Kicker({ children, light }: { children: React.ReactNode; light?: boolean }) {
  return (
    <p
      className={cn(
        'mb-0 flex max-w-none items-center gap-2.5 text-[13px] font-medium',
        light ? 'text-white/70' : 'text-[var(--hv-ink-2)]'
      )}
    >
      <Sphere className="h-2 w-2" />
      {children}
    </p>
  )
}

export { gsap, ScrollTrigger }
