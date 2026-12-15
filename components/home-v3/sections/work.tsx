'use client'

/* ── Selected work ────────────────────────────────────────────────────────────
   A WebGL carousel of the products we shipped. Clicking a plane opens the case:
   the plane squares up to the camera, a DOM copy takes over from exactly its
   on-screen rect and flies into the case layout (shared element), dissolving
   into a wireframe on the way; on landing the interface is re-built band by
   band under a scanline while the case copy rises in. Closing flies it back. */

import * as React from 'react'
import { ArrowLeft, ArrowRight, ArrowUpRight, X } from 'lucide-react'
import { cn } from '@/lib/utils'
import { PROJECTS } from '@/lib/home-v3'
import { KineticHeading, Kicker, MagneticButton, Reveal, ScrambleText, WRAP, gsap } from '../core/ui'
import { env, initInput } from '../core/store'
import { WorkCarousel, type WorkCarouselHandle } from '../gl/work-carousel'

const IMAGES = PROJECTS.map((p) => p.image)
const pad = (n: number) => String(n).padStart(2, '0')

export function WorkSection() {
  const carousel = React.useRef<WorkCarouselHandle>(null)
  const region = React.useRef<HTMLDivElement>(null)
  const [active, setActive] = React.useState(0)
  const [open, setOpen] = React.useState<{ i: number; rect: DOMRect | null } | null>(null)
  const busy = React.useRef(false)

  const openCase = React.useCallback(async (i: number) => {
    if (busy.current) return
    busy.current = true
    initInput()
    const c = carousel.current
    if (c) await c.flatten(i)
    const rect = c?.getRect(i) ?? null
    c?.setHidden(i)
    setOpen({ i, rect })
  }, [])

  const closed = React.useCallback(() => {
    carousel.current?.setHidden(null)
    carousel.current?.unflatten()
    setOpen(null)
    busy.current = false
    region.current?.focus({ preventScroll: true })
  }, [])

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault()
      carousel.current?.go(1)
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault()
      carousel.current?.go(-1)
    } else if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      void openCase(active)
    }
  }

  const p = PROJECTS[active]

  return (
    <section className="hx-dark relative overflow-hidden py-28 md:py-40">
      <div className={cn(WRAP, 'flex flex-wrap items-end justify-between gap-8')}>
        <div>
          <Kicker>Selected work</Kicker>
          <KineticHeading text={"Systems we've\nshipped"} className="hx-h2 mt-6" />
        </div>
        <Reveal>
          <p className="hx-lead mb-0">
            Real platforms running real businesses. Drag through them — open one to see what changed.
          </p>
        </Reveal>
      </div>

      <div
        ref={region}
        role="region"
        aria-roledescription="carousel"
        aria-label="Selected work — use the arrow keys to browse, Enter to open"
        tabIndex={0}
        onKeyDown={onKey}
        className="relative mt-14 outline-none focus-visible:ring-1 focus-visible:ring-[var(--hx-cyan)]/60 md:mt-20"
      >
        <WorkCarousel
          ref={carousel}
          images={IMAGES}
          onActive={setActive}
          onOpen={(i) => void openCase(i)}
          className="h-[56vh] min-h-[340px] w-full md:h-[66vh] md:min-h-[460px]"
        />
        {/* the live title of the centred project, for screen readers */}
        <p className="sr-only" aria-live="polite">
          {`${p.title}, ${active + 1} of ${PROJECTS.length}`}
        </p>
      </div>

      <div className={cn(WRAP, 'mt-10 flex flex-wrap items-end justify-between gap-8 md:mt-12')}>
        <div className="min-w-0">
          <p className="hx-label mb-3">
            {p.industry} · {p.client}
          </p>
          <h3 className="hx-h3 m-0 text-[clamp(1.6rem,2.6vw,2.6rem)]" aria-hidden>
            <ScrambleText key={p.slug} text={p.title} trigger="mount" />
          </h3>
        </div>
        <div className="flex items-center gap-3">
          <span className="hx-label mr-3 tabular-nums" aria-hidden>
            <span className="text-[var(--hx-ink)]">{pad(active + 1)}</span> / {pad(PROJECTS.length)}
          </span>
          <MagneticButton variant="ghost" onClick={() => carousel.current?.go(-1)} className="h-12 w-12 justify-center px-0">
            <ArrowLeft className="h-[18px] w-[18px]" strokeWidth={1.5} aria-hidden />
            <span className="sr-only">Previous project</span>
          </MagneticButton>
          <MagneticButton variant="ghost" onClick={() => carousel.current?.go(1)} className="h-12 w-12 justify-center px-0">
            <ArrowRight className="h-[18px] w-[18px]" strokeWidth={1.5} aria-hidden />
            <span className="sr-only">Next project</span>
          </MagneticButton>
          <MagneticButton variant="paper" onClick={() => void openCase(active)}>
            Open case <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} aria-hidden />
          </MagneticButton>
        </div>
      </div>

      {/* every case reachable without the canvas */}
      <ul className="sr-only">
        {PROJECTS.map((x, i) => (
          <li key={x.slug}>
            <button type="button" onClick={() => void openCase(i)}>
              Open case: {x.title}
            </button>
          </li>
        ))}
      </ul>

      {open ? (
        <CaseOverlay
          index={open.i}
          startRect={open.rect}
          returnRect={() => carousel.current?.getRect(open.i) ?? null}
          onClosed={closed}
        />
      ) : null}
    </section>
  )
}

/* ── Case overlay ─────────────────────────────────────────────────────────── */

const BANDS = 10

function lockScroll(on: boolean) {
  const html = document.documentElement
  html.style.overflow = on ? 'hidden' : ''
  // the page's smooth scroller listens for this (and Lenis honours data-lenis-prevent)
  window.dispatchEvent(new CustomEvent('hx:scroll-lock', { detail: on }))
  const lenis = (window as unknown as { lenis?: { stop?: () => void; start?: () => void } }).lenis
  if (on) lenis?.stop?.()
  else lenis?.start?.()
}

function CaseOverlay({
  index,
  startRect,
  returnRect,
  onClosed,
}: {
  index: number
  startRect: DOMRect | null
  returnRect: () => DOMRect | null
  onClosed: () => void
}) {
  const p = PROJECTS[index]
  const root = React.useRef<HTMLDivElement>(null)
  const backdrop = React.useRef<HTMLDivElement>(null)
  const target = React.useRef<HTMLDivElement>(null)
  const flyer = React.useRef<HTMLDivElement>(null)
  const flyerWire = React.useRef<HTMLDivElement>(null)
  const closeBtn = React.useRef<HTMLButtonElement>(null)
  const [landed, setLanded] = React.useState(false)
  const closing = React.useRef(false)
  const titleId = `hx-case-${p.slug}`

  // open: backdrop in, flyer from the plane rect to the layout slot
  React.useLayoutEffect(() => {
    lockScroll(true)
    const t = target.current
    const f = flyer.current
    const b = backdrop.current
    if (!t || !f || !b) return
    root.current?.scrollTo({ top: 0 })
    const to = t.getBoundingClientRect()
    if (env.reduced || !startRect) {
      gsap.set(b, { opacity: 1 })
      f.style.display = 'none'
      setLanded(true)
      return
    }
    // case copy waits for the shared element to land
    gsap.set(root.current!.querySelectorAll('[data-rise], [data-chip]'), { opacity: 0 })
    gsap.set(f, { left: startRect.left, top: startRect.top, width: startRect.width, height: startRect.height, borderRadius: 10 })
    gsap.set(b, { opacity: 0 })
    const tl = gsap.timeline({
      onComplete: () => {
        f.style.display = 'none'
        setLanded(true)
      },
    })
    tl.to(b, { opacity: 1, duration: 0.6, ease: 'power2.out' }, 0)
      .to(f, { left: to.left, top: to.top, width: to.width, height: to.height, borderRadius: 18, duration: 1.0, ease: 'expo.inOut' }, 0)
      .to(flyerWire.current, { opacity: 0.92, duration: 0.7, ease: 'power2.in' }, 0.2)
    return () => {
      tl.kill()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // landed: interface reveal + copy
  React.useEffect(() => {
    if (!landed) return
    closeBtn.current?.focus({ preventScroll: true })
    const el = root.current
    if (!el) return
    const bands = el.querySelectorAll<HTMLElement>('[data-band]')
    const scan = el.querySelector<HTMLElement>('[data-scan]')
    const img = el.querySelector<HTMLElement>('[data-case-img]')
    const lines = el.querySelectorAll<HTMLElement>('[data-rise]')
    const chips = el.querySelectorAll<HTMLElement>('[data-chip]')
    if (env.reduced) {
      gsap.set(bands, { opacity: 0 })
      gsap.set([lines, chips], { opacity: 1, y: 0 })
      return
    }
    const tl = gsap.timeline()
    tl.fromTo(scan, { top: '0%', opacity: 1 }, { top: '100%', duration: 1.5, ease: 'power1.inOut' }, 0)
      .to(scan, { opacity: 0, duration: 0.3 }, 1.4)
      .to(bands, { opacity: 0, duration: 0.45, ease: 'power2.out', stagger: 0.14 }, 0.05)
      .fromTo(img, { filter: 'grayscale(1) brightness(0.55) contrast(1.25)' }, { filter: 'grayscale(0) brightness(1) contrast(1)', duration: 1.6, ease: 'power2.out' }, 0)
      .fromTo(lines, { yPercent: 110, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 1.0, ease: 'expo.out', stagger: 0.07 }, 0.1)
      .fromTo(chips, { scale: 0.6, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.6, ease: 'back.out(2)', stagger: 0.05 }, 0.6)
    return () => {
      tl.kill()
    }
  }, [landed])

  const close = React.useCallback(() => {
    if (closing.current) return
    closing.current = true
    const el = root.current
    const t = target.current
    const f = flyer.current
    const b = backdrop.current
    const done = () => {
      lockScroll(false)
      onClosed()
    }
    if (!el || !t || !f || !b || env.reduced) return done()
    const from = t.getBoundingClientRect()
    const to = returnRect()
    const content = el.querySelectorAll<HTMLElement>('[data-rise], [data-chip], [data-case-chrome]')
    const tl = gsap.timeline({ onComplete: done })
    tl.to(content, { opacity: 0, y: -12, duration: 0.35, ease: 'power2.in', stagger: 0.01 }, 0)
    if (to) {
      gsap.set(flyerWire.current, { opacity: 0 })
      gsap.set(f, { display: 'block', left: from.left, top: from.top, width: from.width, height: from.height, borderRadius: 18 })
      t.style.visibility = 'hidden'
      tl.to(f, { left: to.left, top: to.top, width: to.width, height: to.height, borderRadius: 10, duration: 0.85, ease: 'expo.inOut' }, 0.15)
    }
    tl.to(b, { opacity: 0, duration: 0.6, ease: 'power2.inOut' }, 0.35)
  }, [onClosed, returnRect])

  // Esc + focus trap
  React.useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        close()
        return
      }
      if (e.key !== 'Tab' || !root.current) return
      const f = Array.from(
        root.current.querySelectorAll<HTMLElement>('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])')
      ).filter((x) => x.offsetParent !== null)
      if (!f.length) return
      const first = f[0]
      const last = f[f.length - 1]
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault()
        last.focus()
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault()
        first.focus()
      }
    }
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('keydown', onKey)
      lockScroll(false)
    }
  }, [close])

  const wire = (
    <>
      {Array.from({ length: BANDS }, (_, i) => (
        <span
          key={i}
          data-band
          aria-hidden
          className="absolute inset-x-0"
          style={{
            top: `${(i / BANDS) * 100}%`,
            height: `${100 / BANDS + 0.2}%`,
            background: '#0F0E12',
            backgroundImage:
              'linear-gradient(rgb(20 200 204 / 0.28) 1px, transparent 1px), linear-gradient(90deg, rgb(20 200 204 / 0.28) 1px, transparent 1px)',
            backgroundSize: '32px 32px',
            backgroundPosition: `0 ${-i * 3.2}px`,
            opacity: 0.92,
          }}
        />
      ))}
    </>
  )

  return (
    <div
      ref={root}
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
      data-lenis-prevent
      className="hx-dark fixed inset-0 z-[90] overflow-y-auto overscroll-contain bg-transparent"
      style={{ fontFamily: 'var(--hx-display), ui-sans-serif, system-ui' }}
    >
      <div ref={backdrop} aria-hidden className="fixed inset-0 bg-[var(--hx-night)]" />

      <div className="relative mx-auto grid min-h-full w-full max-w-[90rem] gap-10 px-5 pb-16 pt-24 md:px-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-center lg:gap-16">
        <div data-case-chrome className="fixed right-5 top-5 z-10 md:right-8 md:top-8">
          <button
            ref={closeBtn}
            type="button"
            onClick={close}
            className="group flex h-12 items-center gap-2 rounded-full border border-[var(--hx-line)] bg-[var(--hx-night)]/70 px-5 text-[14px] text-[var(--hx-ink)] backdrop-blur transition-colors hover:bg-[var(--hx-paper)] hover:text-[var(--hx-night)]"
            data-cursor="hide"
          >
            <X className="h-4 w-4 transition-transform duration-500 group-hover:rotate-90" strokeWidth={1.5} aria-hidden />
            Close
            <span className="hx-label ml-1 hidden opacity-60 md:inline">esc</span>
          </button>
        </div>

        <div className="order-2 lg:order-1">
          <p className="hx-label mb-0 overflow-hidden">
            <span data-rise className="block">
              Case {pad(index + 1)} — {p.industry}
            </span>
          </p>
          <h2 id={titleId} className="hx-h2 mb-0 mt-5 overflow-hidden">
            <span data-rise className="block">
              {p.title}
            </span>
          </h2>
          <p className="mb-0 mt-4 overflow-hidden text-[var(--hx-ink-2)]">
            <span data-rise className="block">
              {p.client}
            </span>
          </p>

          <ul className="m-0 mt-10 list-none border-t border-[var(--hx-line)] p-0">
            {p.results.map((r, i) => (
              <li key={r} className="overflow-hidden border-b border-[var(--hx-line)]">
                <span data-rise className="flex items-baseline gap-4 py-4">
                  <span className="hx-label w-6 shrink-0">{pad(i + 1)}</span>
                  <span className="text-[clamp(1.05rem,1.4vw,1.35rem)] leading-snug">
                    {landed ? <ScrambleText text={r} trigger="mount" /> : r}
                  </span>
                </span>
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-wrap gap-2" aria-label="Stack">
            {p.stack.map((s) => (
              <span
                key={s}
                data-chip
                className="hx-label rounded-full border border-[var(--hx-line)] px-3 py-1.5 text-[var(--hx-ink)]"
              >
                {s}
              </span>
            ))}
          </div>

          <div data-case-chrome className="mt-10">
            <MagneticButton href="/work" variant="paper">
              All case studies <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} aria-hidden />
            </MagneticButton>
          </div>
        </div>

        <div className="order-1 lg:order-2">
          <div
            ref={target}
            className="relative aspect-[16/9] w-full overflow-hidden rounded-[18px] bg-[var(--hx-night-2)]"
            style={{ visibility: landed ? 'visible' : 'hidden' }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img data-case-img src={p.image} alt={`${p.title} — product interface`} className="absolute inset-0 h-full w-full object-cover" />
            {wire}
            <span
              data-scan
              aria-hidden
              className="pointer-events-none absolute inset-x-0 h-[2px] -translate-y-1/2 bg-[var(--hx-cyan)]"
              style={{ top: '0%', opacity: 0, boxShadow: '0 0 18px 4px rgb(20 200 204 / 0.55), 0 0 2px 1px rgb(255 255 255 / 0.8)' }}
            />
          </div>
          <p data-case-chrome className="hx-label mb-0 mt-3 flex justify-between">
            <span>interface</span>
            <span>{pad(index + 1)} / {pad(PROJECTS.length)}</span>
          </p>
        </div>
      </div>

      {/* the shared element in flight */}
      <div
        ref={flyer}
        aria-hidden
        className="pointer-events-none fixed z-20 overflow-hidden"
        style={{ left: 0, top: 0, width: 0, height: 0 }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={p.image} alt="" className="absolute inset-0 h-full w-full object-cover" />
        <div ref={flyerWire} className="absolute inset-0" style={{ opacity: 0 }}>
          {wire}
        </div>
      </div>
    </div>
  )
}
