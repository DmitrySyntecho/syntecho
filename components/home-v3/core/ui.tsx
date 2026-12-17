'use client'

/* ── v3 UI primitives ─────────────────────────────────────────────────────────
   Buttons and kinetic typography. Anything that animates per frame reads the
   shared pointer/scroll store and runs on the GSAP ticker, so one loop drives
   the page. All text stays real DOM text (SEO, a11y); the per-char boxes are
   aria-hidden duplicates of an sr-only original.

   Performance rules followed here:
   - never read layout (getBoundingClientRect) inside a scroll handler or a
     frame loop; measure on resize and convert with the cached scroll offset
   - per-frame work only while the element is on screen
   - write transforms / opacity / font-variation only, nothing that reflows */

import * as React from 'react'
import Link from 'next/link'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { cn } from '@/lib/utils'
import { pointer, scroll, env, initInput } from './store'

gsap.registerPlugin(ScrollTrigger)
export { gsap, ScrollTrigger }

/* ── Button ─────────────────────────────────────────────────────────────────
   Static: it never moves toward the cursor. The hover is the interaction —
   a fill floods in from the exact point the pointer entered and drains out
   toward where it left, while the label rolls to its twin. Two pointer
   events, no frame loop. Styles: .hx-btn in app/globals.css. */

type Variant = 'ink' | 'violet' | 'ghost' | 'paper'

function setOrigin(e: React.PointerEvent<HTMLElement>) {
  const el = e.currentTarget
  const r = el.getBoundingClientRect()
  el.style.setProperty('--lx', `${e.clientX - r.left}px`)
  el.style.setProperty('--ly', `${e.clientY - r.top}px`)
}

export function Button({
  href,
  onClick,
  children,
  variant = 'ink',
  className,
  type,
  disabled,
  ...rest
}: {
  href?: string
  onClick?: (e: React.MouseEvent<HTMLElement>) => void
  children: React.ReactNode
  variant?: Variant
  className?: string
  type?: 'button' | 'submit'
  disabled?: boolean
} & Omit<React.HTMLAttributes<HTMLElement>, 'onClick' | 'children' | 'className'>) {
  const inner = (
    <>
      <span className="hx-btn-fill" aria-hidden />
      <span className="hx-btn-label">
        <span className="hx-btn-a">{children}</span>
        <span className="hx-btn-b" aria-hidden>
          {children}
        </span>
      </span>
    </>
  )
  const cls = cn('hx-btn', `hx-btn--${variant}`, className)
  return href ? (
    <Link href={href} onClick={onClick} className={cls} onPointerEnter={setOrigin} onPointerLeave={setOrigin} {...rest}>
      {inner}
    </Link>
  ) : (
    <button
      type={type ?? 'button'}
      onClick={onClick}
      className={cls}
      disabled={disabled}
      onPointerEnter={setOrigin}
      onPointerLeave={setOrigin}
      {...rest}
    >
      {inner}
    </button>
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
        if (text[i] === ' ' || frame >= i + 8) out += text[i]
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
   Char centres are measured once (and on resize) and converted with the
   cached scroll offset each frame — no layout reads while scrolling. Inside a
   sticky stage (.hx-sticky) the chars move with the viewport, so the
   measured viewport position is used as is. */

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

    const sticky = !!el.closest('.hx-sticky')
    const cx = new Float32Array(chars.length)
    const cy = new Float32Array(chars.length)
    const measure = () => {
      const sy = sticky ? 0 : window.scrollY
      for (let i = 0; i < chars.length; i++) {
        const r = chars[i].getBoundingClientRect()
        cx[i] = r.left + r.width / 2
        cy[i] = r.top + r.height / 2 + sy
      }
    }

    gsap.set(chars, { yPercent: 115, rotate: 7 })
    let entered = false
    const play = () =>
      gsap.to(chars, {
        yPercent: 0,
        rotate: 0,
        duration: 1.15,
        ease: 'expo.out',
        stagger: 0.016,
        delay: delay / 1000,
        onComplete: () => {
          entered = true
          measure()
        },
      })
    let st: ScrollTrigger | null = null
    if (immediate) play()
    else st = ScrollTrigger.create({ trigger: el, start: 'top 88%', once: true, onEnter: play })

    if (!proximity || env.touch) return () => st?.kill()

    const ro = new ResizeObserver(() => entered && measure())
    ro.observe(el)
    const cur = new Float32Array(chars.length)
    let visible = false
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting))
    io.observe(el)
    const R = 240
    const tick = () => {
      if (!visible || !entered) return
      const sy = sticky ? 0 : scroll.y
      for (let i = 0; i < chars.length; i++) {
        const x = cx[i]
        const y = cy[i] - sy
        const d = Math.hypot(pointer.x - x, pointer.y - y)
        const t = pointer.active && d < R ? 1 - d / R : 0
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
        const ang = Math.atan2(y - pointer.y, x - pointer.x)
        chars[i].style.translate = `${(Math.cos(ang) * push * 0.35).toFixed(2)}px ${(Math.sin(ang) * push * 0.35 - k * 5).toFixed(2)}px`
      }
    }
    gsap.ticker.add(tick)
    return () => {
      st?.kill()
      ro.disconnect()
      io.disconnect()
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
                {/* two layers per char: .hx-char takes the entrance and the cursor,
                    .hx-glyph is free for other effects (e.g. the hero's scroll scatter)
                    so no two animations ever own the same transform */}
                {Array.from(word).map((ch, ci) => (
                  <span key={ci} className="hx-char">
                    <span className="hx-glyph">{ch}</span>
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
    let visible = false
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting))
    io.observe(el)
    const tick = () => {
      if (!visible) return
      s += (scroll.v - s) * 0.12
      const v = Math.max(-60, Math.min(60, s)) * amount
      el.style.transform = Math.abs(v) < 0.05 ? '' : `skewY(${(v * 0.05).toFixed(3)}deg) scaleY(${(1 + Math.abs(v) * 0.004).toFixed(4)})`
    }
    gsap.ticker.add(tick)
    return () => {
      io.disconnect()
      gsap.ticker.remove(tick)
    }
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
        gsap.to(el, {
          y: 0,
          opacity: 1,
          clipPath: 'inset(0 0 0% 0)',
          duration: 1.1,
          ease: 'expo.out',
          delay: delay / 1000,
          // leave no transform behind: a transformed ancestor would break
          // position:fixed children (toasts, dialogs) and costs a layer
          clearProps: 'clipPath,transform',
        }),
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
