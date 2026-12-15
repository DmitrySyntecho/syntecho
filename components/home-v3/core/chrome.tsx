'use client'

/* ── Header, menu, theme ──────────────────────────────────────────────────────
   The homepage header: wordmark and nav draw with a difference blend so they
   invert over dark sections and images without swapping colours. It hides on
   scroll down and returns on scroll up. The menu opens as a circle grown
   from the button; the theme toggle repaints the page through a circular
   view transition from the toggle itself. */

import * as React from 'react'
import Link from 'next/link'
import { useTheme } from 'next-themes'
import { ArrowUpRight } from 'lucide-react'
import { MagneticButton, Magnetic, gsap } from './ui'
import { scroll, env, initInput } from './store'
import { cn } from '@/lib/utils'

const NAV = [
  { label: 'Work', href: '#work' },
  { label: 'Services', href: '#services' },
  { label: 'Process', href: '#process' },
  { label: 'Answers', href: '#faq' },
]

const MENU = [
  { label: 'Services', href: '/services', note: 'What we build' },
  { label: 'Case studies', href: '/work', note: 'Systems we shipped' },
  { label: 'How we work', href: '/how-we-work', note: 'Discovery to support' },
  { label: 'Industries', href: '/industries', note: 'Who we build for' },
  { label: 'About', href: '/about', note: 'The studio' },
  { label: 'Contact', href: '/contact', note: 'Start a project' },
]

function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme()
  const [mounted, setMounted] = React.useState(false)
  React.useEffect(() => setMounted(true), [])
  const dark = mounted && resolvedTheme === 'dark'
  const flip = (e: React.MouseEvent) => {
    const next = dark ? 'light' : 'dark'
    const d = document as Document & { startViewTransition?: (cb: () => void) => { ready: Promise<void> } }
    if (!d.startViewTransition || env.reduced) return setTheme(next)
    const x = e.clientX
    const y = e.clientY
    const r = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y))
    const vt = d.startViewTransition(() => setTheme(next))
    vt.ready.then(() => {
      document.documentElement.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${r}px at ${x}px ${y}px)`] },
        { duration: 900, easing: 'cubic-bezier(0.76, 0, 0.24, 1)', pseudoElement: '::view-transition-new(root)' }
      )
    })
  }
  return (
    <Magnetic strength={0.4}>
      <button
        type="button"
        onClick={flip}
        aria-label={dark ? 'Switch to light theme' : 'Switch to dark theme'}
        className="relative flex h-11 w-11 items-center justify-center rounded-full border border-[var(--hx-line)] bg-[var(--hx-bg)]/60 backdrop-blur"
      >
        {/* sun ↔ moon: a second disc slides over the first to bite out a crescent */}
        <span className="relative block h-[16px] w-[16px] overflow-hidden rounded-full bg-[var(--hx-ink)]">
          <span
            className="absolute h-[16px] w-[16px] rounded-full bg-[var(--hx-bg)] transition-transform duration-700"
            style={{ transform: dark ? 'translate(6px,-5px)' : 'translate(20px,-20px)', transitionTimingFunction: 'var(--hx-ease)' }}
          />
        </span>
      </button>
    </Magnetic>
  )
}

export function HomeHeader() {
  const bar = React.useRef<HTMLElement>(null)
  const blend = React.useRef<HTMLDivElement>(null)
  const [open, setOpen] = React.useState(false)
  const overlay = React.useRef<HTMLDivElement>(null)
  const btn = React.useRef<HTMLButtonElement>(null)
  const first = React.useRef(true)

  // hide on scroll down, show on scroll up
  React.useEffect(() => {
    initInput()
    let shown = 1
    let y = 0
    const tick = () => {
      const el = bar.current
      if (!el) return
      if (scroll.y < 80 || scroll.v < -0.5) shown = 1
      else if (scroll.v > 1.5) shown = 0
      y += ((shown ? 0 : -110) - y) * 0.14
      const tf = Math.abs(y) < 0.1 ? '' : `translateY(${y}%)`
      el.style.transform = tf
      if (blend.current) blend.current.style.transform = tf
    }
    gsap.ticker.add(tick)
    return () => gsap.ticker.remove(tick)
  }, [])

  // menu: circular reveal from the button, links rise in
  React.useEffect(() => {
    const el = overlay.current
    if (!el) return
    if (first.current) {
      first.current = false
      return
    }
    const b = btn.current?.getBoundingClientRect()
    const x = b ? b.left + b.width / 2 : innerWidth - 40
    const y = b ? b.top + b.height / 2 : 40
    const r = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y))
    const items = el.querySelectorAll('.hx-menu-item > *')
    window.dispatchEvent(new CustomEvent('hx:scroll-lock', { detail: open }))
    if (open) {
      el.style.visibility = 'visible'
      gsap.fromTo(el, { clipPath: `circle(0px at ${x}px ${y}px)` }, { clipPath: `circle(${r}px at ${x}px ${y}px)`, duration: 0.9, ease: 'expo.inOut' })
      gsap.fromTo(items, { yPercent: 110 }, { yPercent: 0, duration: 1, ease: 'expo.out', stagger: 0.05, delay: 0.35 })
      window.setTimeout(() => el.querySelector<HTMLElement>('a')?.focus({ preventScroll: true }), 400)
    } else {
      gsap.to(el, {
        clipPath: `circle(0px at ${x}px ${y}px)`,
        duration: 0.7,
        ease: 'expo.inOut',
        onComplete: () => void (el.style.visibility = 'hidden'),
      })
      btn.current?.focus({ preventScroll: true })
    }
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', esc)
    return () => window.removeEventListener('keydown', esc)
  }, [open])

  return (
    <>
      {/* A fixed element is its own stacking context, so the difference blend
          has to sit on the fixed layer itself. Wordmark + nav live on a blend
          layer; the coloured controls on a normal layer above it. */}
      <div ref={blend} className="pointer-events-none fixed inset-x-0 top-0 z-[85] text-white mix-blend-difference">
        <div className="mx-auto flex h-20 max-w-[90rem] items-center justify-between px-5 md:px-10">
          <Link href="/" aria-label="Syntecho home" className="pointer-events-auto flex items-center">
            <span className="text-[22px] font-semibold tracking-[-0.04em] [font-variation-settings:'wdth'_80]">syntecho</span>
            <span className="ml-1 inline-block h-2 w-2 rounded-full bg-current" />
          </Link>
          <nav aria-label="Sections" className="pointer-events-auto hidden items-center gap-8 text-[14px] lg:flex">
            {NAV.map((n) => (
              <a key={n.href} href={n.href} className="hx-navlink relative py-2">
                {n.label}
              </a>
            ))}
          </nav>
          <span className="w-40" />
        </div>
      </div>
      <header ref={bar} className="pointer-events-none fixed inset-x-0 top-0 z-[86]">
        <div className="mx-auto flex h-20 max-w-[90rem] items-center justify-end px-5 md:px-10">
          <div className="pointer-events-auto flex items-center gap-2">
            <span className="hidden sm:block">
              <ThemeToggle />
            </span>
            <span className="hidden md:block">
              <MagneticButton href="/contact" variant="violet" className="h-11 px-5 text-[14px]">
                Start a project
              </MagneticButton>
            </span>
            <Magnetic strength={0.4}>
              <button
                ref={btn}
                type="button"
                aria-expanded={open}
                aria-controls="hx-menu"
                aria-label={open ? 'Close menu' : 'Open menu'}
                onClick={() => setOpen((v) => !v)}
                className={cn(
                  'relative flex h-11 w-11 items-center justify-center rounded-full transition-colors duration-500',
                  open ? 'bg-[#F3F1EC] text-[#16151A]' : 'bg-[#16151A] text-[#F3F1EC]'
                )}
              >
                <span className="relative block h-3 w-5">
                  <span
                    className={cn('absolute left-0 h-[1.5px] w-full bg-current transition-all duration-500', open ? 'top-1/2 rotate-45' : 'top-0')}
                    style={{ transitionTimingFunction: 'var(--hx-ease)' }}
                  />
                  <span
                    className={cn('absolute left-0 h-[1.5px] w-full bg-current transition-all duration-500', open ? 'top-1/2 -rotate-45' : 'top-full')}
                    style={{ transitionTimingFunction: 'var(--hx-ease)' }}
                  />
                </span>
              </button>
            </Magnetic>
          </div>
        </div>
      </header>

      <div
        ref={overlay}
        id="hx-menu"
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        aria-hidden={!open}
        className="hx-dark fixed inset-0 z-[84] flex flex-col justify-between overflow-y-auto px-5 pb-10 pt-28 md:px-10"
        style={{ visibility: 'hidden' }}
        data-lenis-prevent
      >
        <nav aria-label="Main" className="mx-auto w-full max-w-[90rem]">
          <ul className="m-0 list-none p-0">
            {MENU.map((m, i) => (
              <li key={m.href} className="hx-menu-item overflow-hidden border-b border-[var(--hx-line)]">
                <Link href={m.href} onClick={() => setOpen(false)} tabIndex={open ? 0 : -1} className="group flex items-baseline justify-between gap-6 py-3 md:py-4">
                  <span className="flex items-baseline gap-5">
                    <span className="hx-label">0{i + 1}</span>
                    <span
                      className="hx-h2 inline-block transition-[font-variation-settings,translate] duration-700 group-hover:translate-x-4 group-hover:[font-variation-settings:'wght'_760,'wdth'_100]"
                      style={{ transitionTimingFunction: 'var(--hx-ease)' }}
                    >
                      {m.label}
                    </span>
                  </span>
                  <span className="hidden items-center gap-3 text-[var(--hx-ink-2)] md:flex">
                    {m.note}
                    <ArrowUpRight className="h-5 w-5 -translate-x-2 opacity-0 transition-all duration-500 group-hover:translate-x-0 group-hover:opacity-100" strokeWidth={1.5} />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="mx-auto mt-10 flex w-full max-w-[90rem] flex-wrap items-end justify-between gap-6">
          <div className="hx-menu-item overflow-hidden">
            <a href="tel:+18888078315" className="block text-2xl tracking-[-0.02em]" tabIndex={open ? 0 : -1}>
              +1 (888) 807-8315
            </a>
          </div>
          <div className="hx-menu-item overflow-hidden">
            <p className="hx-label mb-0 max-w-none">700 S. Rosemary Ave, Suite 204 · West Palm Beach, FL</p>
          </div>
        </div>
      </div>
    </>
  )
}
