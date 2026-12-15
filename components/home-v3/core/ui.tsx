'use client'

/* ── v3 UI primitives ─────────────────────────────────────────────────────────
   Magnetic interface + kinetic typography. Everything reads the shared
   pointer/scroll store and animates on the GSAP ticker, so there is exactly
   one loop driving the page. All text stays real DOM text (SEO, a11y); the
   per-char boxes are aria-hidden duplicates of an sr-only original. */

import * as React from 'react'
import Link from 'next/link'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { cn } from '@/lib/utils'
import { pointer, scroll, env, Spring, initInput } from './store'

gsap.registerPlugin(ScrollTrigger)
export { gsap, ScrollTrigger }

/* ── Magnetic ───────────────────────────────────────────────────────────────
   Pulls its child toward the cursor inside a radius, with a spring, and lets
   go with inertia. The inner element stretches along the pull direction, which
   is what makes the surface read as elastic. */

export function Magnetic({
  children,
  strength = 0.35,
  radius = 1.6,
  className,
}: {
  children: React.ReactElement
  strength?: number
  radius?: number
  className?: string
}) {
  const ref = React.useRef<HTMLSpanElement>(null)
  React.useEffect(() => {
    initInput()
    const el = ref.current
    if (!el || env.touch || env.reduced) return
    const sx = new Spring(0.14, 0.7)
    const sy = new Spring(0.14, 0.7)
    const ss = new Spring(0.16, 0.62)
    const inner = el.firstElementChild as HTMLElement | null
    let rect = el.getBoundingClientRect()
    let ox = 0
    let oy = 0
    const measure = () => {
      rect = el.getBoundingClientRect()
      // remove our own current offset so the rest position is measured
      rect = new DOMRect(rect.left - ox, rect.top - oy, rect.width, rect.height)
    }
    const ro = new ResizeObserver(measure)
    ro.observe(el)
    window.addEventListener('scroll', measure, { passive: true })
    const tick = () => {
      const cx = rect.left + rect.width / 2
      const cy = rect.top + rect.height / 2
      const dx = pointer.x - cx
      const dy = pointer.y - cy
      const reach = Math.max(rect.width, rect.height) * radius
      const d = Math.hypot(dx, dy)
      const inside = d < reach && pointer.active
      sx.target = inside ? dx * strength : 0
      sy.target = inside ? dy * strength : 0
      ss.target = inside ? Math.min(d / reach, 1) * 0.12 : 0
      ox = sx.step()
      oy = sy.step()
      const s = ss.step()
      if (Math.abs(ox) < 0.01 && Math.abs(oy) < 0.01 && Math.abs(s) < 0.0005 && !inside) {
        el.style.transform = ''
        if (inner) inner.style.transform = ''
        return
      }
      const ang = Math.atan2(dy, dx)
      el.style.transform = `translate3d(${ox}px,${oy}px,0)`
      if (inner) {
        inner.style.transform = `rotate(${ang}rad) scale(${1 + s * 0.6}, ${1 - s * 0.35}) rotate(${-ang}rad)`
        inner.style.setProperty('--lx', `${((pointer.x - rect.left) / rect.width) * 100}%`)
        inner.style.setProperty('--ly', `${((pointer.y - rect.top) / rect.height) * 100}%`)
      }
    }
    gsap.ticker.add(tick)
    return () => {
      gsap.ticker.remove(tick)
      ro.disconnect()
      window.removeEventListener('scroll', measure)
    }
  }, [radius, strength])
  return (
    <span ref={ref} className={cn('inline-block will-change-transform', className)}>
      {children}
    </span>
  )
}

/** Pill button/link: magnetic, elastic, with a light that follows the cursor
 *  inside it and a label that rolls to a duplicate on hover. */
export function MagneticButton({
  href,
  onClick,
  children,
  variant = 'ink',
  className,
  type,
  disabled,
}: {
  href?: string
  onClick?: (e: React.MouseEvent) => void
  children: React.ReactNode
  variant?: 'ink' | 'violet' | 'ghost' | 'paper'
  className?: string
  type?: 'button' | 'submit'
  disabled?: boolean
}) {
  const tone = {
    ink: 'text-[#FBFAF8] [&>.hx-btn-fill]:bg-[#16151A]',
    violet: 'text-white [&>.hx-btn-fill]:bg-[var(--hx-violet)]',
    paper: 'text-[#16151A] [&>.hx-btn-fill]:bg-[#FBFAF8]',
    ghost: 'text-[var(--hx-ink)] [&>.hx-btn-fill]:border [&>.hx-btn-fill]:border-[var(--hx-line)]',
  }[variant]
  const inner = (
    <>
      <span className="hx-btn-fill" aria-hidden />
      <span className="relative block overflow-hidden">
        <span className="flex items-center gap-2 transition-transform duration-500 group-hover/btn:-translate-y-full" style={{ transitionTimingFunction: 'var(--hx-ease)' }}>
          {children}
        </span>
        <span aria-hidden className="absolute inset-0 flex translate-y-full items-center gap-2 transition-transform duration-500 group-hover/btn:translate-y-0" style={{ transitionTimingFunction: 'var(--hx-ease)' }}>
          {children}
        </span>
      </span>
    </>
  )
  const cls = cn('hx-btn group/btn transition-[scale,opacity] duration-200 active:scale-[0.95] disabled:opacity-60', tone, className)
  return (
    <Magnetic>
      {href ? (
        <Link href={href} className={cls} data-cursor="hide">
          {inner}
        </Link>
      ) : (
        <button type={type ?? 'button'} onClick={onClick} className={cls} data-cursor="hide" disabled={disabled}>
          {inner}
        </button>
      )}
    </Magnetic>
  )
}

export function Sphere({ className }: { className?: string }) {
  return <span aria-hidden className={cn('hv-sphere inline-block shrink-0 rounded-full', className)} />
}

export function Kicker({ children, className }: { children: string; className?: string }) {
  return (
    <p className={cn('hx-label mb-0 flex max-w-none items-center gap-2.5', className)}>
      <Sphere className="h-2 w-2" />
      <ScrambleText text={children} />
    </p>
  )
}

/* ── Scramble ───────────────────────────────────────────────────────────────
   Resolves left to right from random glyphs when it enters the viewport and
   again on hover. Width is locked by a hidden copy so nothing reflows. */

const GLYPHS = '!<>-_\\/[]{}=+*^?#01ABCDEF'
export function ScrambleText({ text, className, trigger = 'view' }: { text: string; className?: string; trigger?: 'view' | 'mount' }) {
  const ref = React.useRef<HTMLSpanElement>(null)
  const running = React.useRef(false)
  const run = React.useCallback(() => {
    const el = ref.current
    if (!el || env.reduced || running.current) return
    running.current = true
    let frame = 0
    const total = text.length + 14
    const id = window.setInterval(() => {
      frame++
      let out = ''
      for (let i = 0; i < text.length; i++) {
        const settle = i + 8
        if (text[i] === ' ' || frame >= settle) out += text[i]
        else out += GLYPHS[(Math.random() * GLYPHS.length) | 0]
      }
      el.textContent = out
      if (frame >= total) {
        el.textContent = text
        running.current = false
        window.clearInterval(id)
      }
    }, 30)
  }, [text])
  React.useEffect(() => {
    initInput()
    const el = ref.current
    if (!el) return
    if (trigger === 'mount') return run()
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        run()
        io.disconnect()
      }
    })
    io.observe(el)
    return () => io.disconnect()
  }, [run, trigger])
  return (
    <span className={cn('relative inline-block', className)} onMouseEnter={run}>
      <span className="invisible whitespace-nowrap" aria-hidden>
        {text}
      </span>
      <span ref={ref} className="absolute inset-0 whitespace-nowrap">
        {text}
      </span>
    </span>
  )
}

/* ── KineticHeading ─────────────────────────────────────────────────────────
   Splits into lines (\n) → words → chars.
   - enters with a per-char rise through a line mask (staggered)
   - each char's weight and width respond to cursor distance (variable font)
   - chars lean away from a fast-moving cursor
   Text is real: an sr-only copy is the accessible name. */

export function KineticHeading({
  text,
  as: Tag = 'h2',
  className,
  proximity = true,
  delay = 0,
  immediate = false,
  base = { wght: 500, wdth: 86 },
  peak = { wght: 780, wdth: 100 },
}: {
  text: string
  as?: React.ElementType
  className?: string
  proximity?: boolean
  delay?: number
  /** play the entrance on mount instead of on scroll-in */
  immediate?: boolean
  base?: { wght: number; wdth: number }
  peak?: { wght: number; wdth: number }
}) {
  const ref = React.useRef<HTMLElement>(null)
  const lines = text.split('\n')

  React.useEffect(() => {
    initInput()
    const el = ref.current
    if (!el) return
    const chars = Array.from(el.querySelectorAll<HTMLElement>('.hx-char'))
    if (env.reduced) return

    gsap.set(chars, { yPercent: 115, rotate: 7 })
    const play = () =>
      gsap.to(chars, { yPercent: 0, rotate: 0, duration: 1.15, ease: 'expo.out', stagger: 0.016, delay: delay / 1000 })
    let st: ScrollTrigger | null = null
    if (immediate) play()
    else st = ScrollTrigger.create({ trigger: el, start: 'top 88%', once: true, onEnter: play })

    if (!proximity || env.touch) return () => st?.kill()

    let rects: DOMRect[] = []
    const measure = () => (rects = chars.map((c) => c.getBoundingClientRect()))
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(el)
    window.addEventListener('scroll', measure, { passive: true })
    const cur = chars.map(() => 0)
    let visible = false
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting))
    io.observe(el)
    const tick = () => {
      if (!visible) return
      const R = 240
      for (let i = 0; i < chars.length; i++) {
        const r = rects[i]
        if (!r) continue
        const cx = r.left + r.width / 2
        const cy = r.top + r.height / 2
        const d = Math.hypot(pointer.x - cx, pointer.y - cy)
        const t = pointer.active ? Math.max(0, 1 - d / R) : 0
        const prev = cur[i]
        cur[i] += (t * t - cur[i]) * 0.14
        const k = cur[i]
        if (k < 0.002) {
          if (prev >= 0.002) {
            chars[i].style.fontVariationSettings = ''
            chars[i].style.translate = ''
          }
          continue
        }
        const w = base.wght + (peak.wght - base.wght) * k
        const wd = base.wdth + (peak.wdth - base.wdth) * k
        chars[i].style.fontVariationSettings = `'wght' ${w.toFixed(0)}, 'wdth' ${wd.toFixed(1)}, 'opsz' 96`
        const push = Math.min(pointer.speed, 40) * k
        const ang = Math.atan2(cy - pointer.y, cx - pointer.x)
        chars[i].style.translate = `${(Math.cos(ang) * push * 0.35).toFixed(2)}px ${(Math.sin(ang) * push * 0.35 - k * 5).toFixed(2)}px`
      }
    }
    gsap.ticker.add(tick)
    return () => {
      st?.kill()
      ro.disconnect()
      io.disconnect()
      window.removeEventListener('scroll', measure)
      gsap.ticker.remove(tick)
    }
  }, [base.wdth, base.wght, delay, immediate, peak.wdth, peak.wght, proximity])

  return (
    <Tag ref={ref} className={cn('mb-0', className)}>
      <span className="sr-only">{text.replace(/\n/g, ' ')}</span>
      <span aria-hidden className="block">
        {lines.map((line, li) => (
          <span key={li} className="hx-line-mask">
            {line.split(' ').map((word, wi, arr) => (
              <span key={wi} className="inline-block whitespace-nowrap">
                {Array.from(word).map((ch, ci) => (
                  <span key={ci} className="hx-char">
                    {ch}
                  </span>
                ))}
                {wi < arr.length - 1 ? <span className="hx-char">&nbsp;</span> : null}
              </span>
            ))}
          </span>
        ))}
      </span>
    </Tag>
  )
}

/** Stretches vertically and skews with scroll speed, settles when the page rests. */
export function VelocityStretch({ children, className, amount = 1 }: { children: React.ReactNode; className?: string; amount?: number }) {
  const ref = React.useRef<HTMLDivElement>(null)
  React.useEffect(() => {
    initInput()
    const el = ref.current
    if (!el || env.reduced) return
    let s = 0
    const tick = () => {
      s += (scroll.v - s) * 0.12
      const v = Math.max(-60, Math.min(60, s)) * amount
      el.style.transform = Math.abs(v) < 0.05 ? '' : `skewY(${(v * 0.05).toFixed(3)}deg) scaleY(${(1 + Math.abs(v) * 0.004).toFixed(4)})`
    }
    gsap.ticker.add(tick)
    return () => gsap.ticker.remove(tick)
  }, [amount])
  return (
    <div ref={ref} className={cn('origin-center will-change-transform', className)}>
      {children}
    </div>
  )
}

/** Rises children through a clip mask when they enter. */
export function Reveal({ children, className, delay = 0, y = 40 }: { children: React.ReactNode; className?: string; delay?: number; y?: number }) {
  const ref = React.useRef<HTMLDivElement>(null)
  React.useEffect(() => {
    initInput()
    const el = ref.current
    if (!el || env.reduced) return
    gsap.set(el, { y, opacity: 0, clipPath: 'inset(0 0 100% 0)' })
    const st = ScrollTrigger.create({
      trigger: el,
      start: 'top 92%',
      once: true,
      onEnter: () =>
        gsap.to(el, { y: 0, opacity: 1, clipPath: 'inset(0 0 0% 0)', duration: 1.1, ease: 'expo.out', delay: delay / 1000, clearProps: 'clipPath' }),
    })
    return () => st.kill()
  }, [delay, y])
  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  )
}

export const WRAP = 'mx-auto w-full max-w-[90rem] px-5 md:px-10'
