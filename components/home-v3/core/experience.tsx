'use client'

/* ── Experience shell ─────────────────────────────────────────────────────────
   Everything that lives for the whole page rather than one section:
   smooth scroll, the cursor system, the ink background and the preloader. */

import * as React from 'react'
import Lenis from 'lenis'
import { FluidBackground } from '../gl/fluid'
import { pointer, env, initInput } from './store'
import { gsap, ScrollTrigger } from './ui'

/* ── Smooth scroll ──────────────────────────────────────────────────────── */

export const lenisRef: { current: Lenis | null } = { current: null }

export function SmoothScroll() {
  React.useEffect(() => {
    initInput()
    if (env.reduced) return
    const lenis = new Lenis({ duration: 1.15, smoothWheel: true, wheelMultiplier: 0.95 })
    lenisRef.current = lenis
    lenis.on('scroll', ScrollTrigger.update)
    const tick = (t: number) => lenis.raf(t * 1000)
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)
    // overlays (case study dialog, menu) ask for the page to hold still
    const lock = (e: Event) => ((e as CustomEvent<boolean>).detail ? lenis.stop() : lenis.start())
    window.addEventListener('hx:scroll-lock', lock)
    // in-page anchors scroll through Lenis
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest('a[href^="#"]') as HTMLAnchorElement | null
      if (!a) return
      const id = a.getAttribute('href')!
      if (id.length < 2) return
      const target = document.querySelector(id)
      if (!target) return
      e.preventDefault()
      lenis.scrollTo(target as HTMLElement, { offset: -20 })
    }
    document.addEventListener('click', onClick)
    return () => {
      window.removeEventListener('hx:scroll-lock', lock)
      document.removeEventListener('click', onClick)
      gsap.ticker.remove(tick)
      lenis.destroy()
      lenisRef.current = null
    }
  }, [])
  return null
}

/* ── Cursor ─────────────────────────────────────────────────────────────────
   Two parts: a dot that is exactly where the pointer is (so precision is
   never worse than the system cursor) and a follower that carries context.
   - default: thin ring, squashes and stretches along its velocity
   - over links/buttons: grows and inverts what's beneath (difference blend)
   - over text: becomes a caret bar
   - data-cursor="view|drag|explore|play" (+ data-cursor-label): a filled disc
     with the action written in it
   - data-cursor="lens": a magnifier showing the image underneath at 2.2x
   - data-cursor="hide": steps aside for elements that animate themselves
   It also writes --cx/--cy on <html> so .hx-reveal layers can unmask hidden
   content under the pointer. Touch devices never see any of this. */

type Mode = 'default' | 'link' | 'text' | 'label' | 'lens' | 'hide'

export function Cursor() {
  const dot = React.useRef<HTMLDivElement>(null)
  const ring = React.useRef<HTMLDivElement>(null)
  const label = React.useRef<HTMLSpanElement>(null)
  const lens = React.useRef<HTMLDivElement>(null)

  React.useEffect(() => {
    initInput()
    if (env.touch) return
    const html = document.documentElement
    html.classList.add('hx-cursor-on')

    let mode: Mode = 'default'
    let lensImg: HTMLImageElement | null = null
    let rx = pointer.x
    let ry = pointer.y
    let size = 36
    let fill = 0
    let caret = 0
    let lensK = 0
    let shown = 0

    const resolve = (el: Element | null) => {
      if (!el || !(el instanceof Element)) return
      const ctx = el.closest('[data-cursor]')
      const kind = ctx?.getAttribute('data-cursor')
      lensImg = null
      if (kind === 'hide') mode = 'hide'
      else if (kind === 'lens') {
        mode = 'lens'
        lensImg = ctx!.querySelector('img')
      } else if (kind) {
        mode = 'label'
        const text = ctx!.getAttribute('data-cursor-label') || kind[0].toUpperCase() + kind.slice(1)
        if (label.current && label.current.textContent !== text) label.current.textContent = text
      } else if (el.closest('a,button,[role="button"],[role="tab"],summary,label,select')) mode = 'link'
      else if (el.closest('p,h1,h2,h3,h4,li,dd,dt,blockquote,input,textarea')) mode = 'text'
      else mode = 'default'
    }
    const over = (e: PointerEvent) => resolve(e.target as Element)
    document.addEventListener('pointerover', over, { passive: true })
    // content moves under a still pointer while scrolling — re-resolve
    let pending = false
    const onScroll = () => {
      if (pending) return
      pending = true
      requestAnimationFrame(() => {
        pending = false
        if (pointer.active) resolve(document.elementFromPoint(pointer.x, pointer.y))
      })
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    // cursor contexts can change attributes without a pointer move (carousel raycast)
    const mo = new MutationObserver(() => {
      if (pointer.active) resolve(document.elementFromPoint(pointer.x, pointer.y))
    })
    mo.observe(document.body, { subtree: true, attributes: true, attributeFilter: ['data-cursor', 'data-cursor-label'] })
    const down = () =>
      ring.current?.animate([{ scale: '1' }, { scale: '0.8' }, { scale: '1' }], { duration: 420, easing: 'cubic-bezier(.22,1,.36,1)' })
    window.addEventListener('pointerdown', down)

    const tick = () => {
      const d = dot.current
      const r = ring.current
      const l = lens.current
      if (!d || !r || !l) return
      shown += ((pointer.active ? 1 : 0) - shown) * 0.2
      html.style.setProperty('--cx', `${pointer.x}px`)
      html.style.setProperty('--cy', `${pointer.y}px`)

      const sizeT =
        mode === 'link' ? 64 : mode === 'label' ? 104 : mode === 'lens' ? 200 : mode === 'hide' ? 0 : mode === 'text' ? 30 : 36
      size += (sizeT - size) * 0.18
      fill += ((mode === 'link' || mode === 'label' ? 1 : 0) - fill) * 0.2
      caret += ((mode === 'text' ? 1 : 0) - caret) * 0.22
      lensK += ((mode === 'lens' && lensImg ? 1 : 0) - lensK) * 0.18

      const follow = mode === 'label' || mode === 'lens' ? 0.22 : 0.16
      rx += (pointer.x - rx) * follow
      ry += (pointer.y - ry) * follow

      const sp = Math.min(pointer.speed, 60)
      const ang = Math.atan2(pointer.vy, pointer.vx)
      const st = 1 + (sp / 60) * 0.55 * (1 - caret)
      const sq = 1 - (sp / 60) * 0.3 * (1 - caret)
      const w = size * (1 - caret * 0.9)
      const h = size * (1 + caret * 0.2)

      d.style.transform = `translate3d(${pointer.x}px,${pointer.y}px,0) translate(-50%,-50%) scale(${(1 - fill) * (1 - lensK)})`
      d.style.opacity = String(shown)

      r.style.width = `${w}px`
      r.style.height = `${h}px`
      r.style.transform = `translate3d(${rx}px,${ry}px,0) translate(-50%,-50%) rotate(${ang}rad) scale(${st},${sq}) rotate(${-ang}rad)`
      r.style.opacity = String(shown * (1 - lensK))
      r.style.setProperty('--fill', fill.toFixed(3))
      r.style.borderRadius = caret > 0.5 ? '2px' : '999px'
      r.dataset.mode = mode

      if (lensK > 0.01 && lensImg) {
        const ir = lensImg.getBoundingClientRect()
        const Z = 2.2
        const D = 200
        const src = lensImg.currentSrc || lensImg.src
        if (l.dataset.src !== src) {
          l.dataset.src = src
          l.style.backgroundImage = `url("${src}")`
        }
        // object-cover maths so the magnified view lines up with what is on screen
        const nw = lensImg.naturalWidth || ir.width
        const nh = lensImg.naturalHeight || ir.height
        const s = Math.max(ir.width / nw, ir.height / nh)
        const dw = nw * s
        const dh = nh * s
        const ox = ir.left + (ir.width - dw) / 2
        const oy = ir.top + (ir.height - dh) / 2
        l.style.backgroundSize = `${dw * Z}px ${dh * Z}px`
        l.style.backgroundPosition = `${-(pointer.x - ox) * Z + D / 2}px ${-(pointer.y - oy) * Z + D / 2}px`
      }
      l.style.transform = `translate3d(${rx}px,${ry}px,0) translate(-50%,-50%) scale(${lensK})`
      l.style.opacity = String(lensK * shown)
    }
    gsap.ticker.add(tick)
    return () => {
      gsap.ticker.remove(tick)
      mo.disconnect()
      document.removeEventListener('pointerover', over)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('pointerdown', down)
      html.classList.remove('hx-cursor-on')
    }
  }, [])

  return (
    <div aria-hidden className="hx-cursor pointer-events-none fixed inset-0 z-[95] hidden [@media(hover:hover)_and_(pointer:fine)]:block">
      <div ref={lens} className="hx-cursor-lens" />
      <div ref={ring} className="hx-cursor-ring">
        <span ref={label} className="hx-cursor-label" />
      </div>
      <div ref={dot} className="hx-cursor-dot" />
    </div>
  )
}

/* ── Preloader ──────────────────────────────────────────────────────────────
   Counts while fonts and the hero scene are prepared, then lifts off with a
   curved edge. Never holds the page for more than ~2.6s. */

export function Preloader({ ready }: { ready: boolean }) {
  const root = React.useRef<HTMLDivElement>(null)
  const count = React.useRef<HTMLSpanElement>(null)
  const path = React.useRef<SVGPathElement>(null)
  const [gone, setGone] = React.useState(false)
  const readyRef = React.useRef(ready)
  readyRef.current = ready

  React.useEffect(() => {
    initInput()
    const el = root.current
    if (!el) return
    if (env.reduced) {
      setGone(true)
      return
    }
    lenisRef.current?.stop()
    document.documentElement.style.overflow = 'hidden'
    window.scrollTo(0, 0)
    const t0 = performance.now()
    let n = 0
    let done = false
    let fonts = false
    ;(document.fonts?.ready ?? Promise.resolve()).then(() => (fonts = true))

    const tick = () => {
      const elapsed = performance.now() - t0
      const canFinish = (readyRef.current && fonts && elapsed > 900) || elapsed > 2600
      const cap = canFinish ? 100 : 86
      n += (cap - n) * (canFinish ? 0.14 : 0.04)
      if (count.current) count.current.textContent = String(Math.round(n)).padStart(3, '0')
      if (canFinish && n > 99.4 && !done) {
        done = true
        if (count.current) count.current.textContent = '100'
        gsap.ticker.remove(tick)
        const tl = gsap.timeline({
          onComplete: () => {
            document.documentElement.style.overflow = ''
            lenisRef.current?.start()
            ScrollTrigger.refresh()
            setGone(true)
          },
        })
        tl.to(el.querySelectorAll('.hx-pre-line > *'), { yPercent: -120, duration: 0.6, ease: 'expo.in', stagger: 0.05 })
        tl.to(path.current, { attr: { d: 'M0 0 H100 V100 Q50 70 0 100 Z' }, duration: 0.45, ease: 'power2.in' }, '-=0.15')
        tl.to(el, { yPercent: -112, duration: 1, ease: 'expo.inOut' }, '<0.1')
        tl.to(path.current, { attr: { d: 'M0 0 H100 V100 Q50 125 0 100 Z' }, duration: 0.7, ease: 'power2.out' }, '<0.25')
      }
    }
    gsap.ticker.add(tick)
    return () => {
      gsap.ticker.remove(tick)
      document.documentElement.style.overflow = ''
    }
  }, [])

  if (gone) return null
  return (
    <div ref={root} className="fixed inset-0 z-[100] flex flex-col justify-between text-[#F3F1EC]" aria-hidden>
      <svg className="absolute inset-x-0 top-0 -z-10 h-[112%] w-full overflow-visible" viewBox="0 0 100 100" preserveAspectRatio="none">
        <path ref={path} d="M0 0 H100 V100 Q50 100 0 100 Z" fill="#0F0E12" />
      </svg>
      <div className="hx-pre-line flex justify-between overflow-hidden p-6 md:p-10">
        <span className="hx-label !text-[#F3F1EC]/60">Syntecho — systems studio</span>
        <span className="hx-label !text-[#F3F1EC]/60">Warming up the machine</span>
      </div>
      <div className="hx-pre-line flex items-end justify-between overflow-hidden p-6 md:p-10">
        <span className="hx-mega hx-mono tabular-nums leading-none">
          <span ref={count}>000</span>
        </span>
        <span className="hv-sphere mb-4 inline-block h-6 w-6 animate-pulse rounded-full" />
      </div>
    </div>
  )
}

/* ── Everything above, in one mount ─────────────────────────────────────── */

export function ExperienceShell({ ready }: { ready: boolean }) {
  return (
    <>
      <SmoothScroll />
      <FluidBackground />
      <Cursor />
      <Preloader ready={ready} />
    </>
  )
}
