'use client'

/* ── Page transitions ─────────────────────────────────────────────────────────
   Mounted once in the root layout so it survives navigation. A same-origin
   link click inside the redesigned homepage (.hx) is intercepted: an ink
   curtain rises with a curved, liquid leading edge while the router fetches
   the next page; when the new path renders, the curtain keeps travelling up
   and off, revealing it through the same curve. Navigation starts at the
   moment of the click, so the animation adds no latency of its own.
   Other pages behave exactly as before. */

import * as React from 'react'
import { usePathname, useRouter } from 'next/navigation'

const EASE = 'cubic-bezier(0.76, 0, 0.24, 1)'

export function PageTransition() {
  const router = useRouter()
  const pathname = usePathname()
  const root = React.useRef<HTMLDivElement>(null)
  const label = React.useRef<HTMLSpanElement>(null)
  const state = React.useRef<'idle' | 'covering' | 'covered'>('idle')
  const target = React.useRef<string | null>(null)

  const reveal = React.useCallback(() => {
    const el = root.current
    if (!el || state.current !== 'covered') return
    state.current = 'idle'
    window.scrollTo(0, 0)
    const path = el.querySelector('path')
    el.getAnimations().forEach((a) => a.cancel())
    path?.getAnimations().forEach((a) => a.cancel())
    el.style.transform = 'translateY(0%)'
    const anim = el.animate([{ transform: 'translateY(0%)' }, { transform: 'translateY(-105%)' }], {
      duration: 850,
      easing: EASE,
      fill: 'forwards',
      delay: 120,
    })
    path?.animate([{ d: 'path("M0 0 H100 V100 Q50 100 0 100 Z")' }, { d: 'path("M0 0 H100 V86 Q50 112 0 86 Z")' }], {
      duration: 850,
      easing: EASE,
      fill: 'forwards',
      delay: 120,
    })
    anim.onfinish = () => {
      el.style.visibility = 'hidden'
      el.style.transform = 'translateY(100%)'
      el.getAnimations().forEach((a) => a.cancel())
      path?.getAnimations().forEach((a) => a.cancel())
    }
  }, [])

  React.useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const onClick = (e: MouseEvent) => {
      if (reduced || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
      const a = (e.target as HTMLElement | null)?.closest('a') as HTMLAnchorElement | null
      if (!a || !a.closest('.hx') || a.target === '_blank' || a.hasAttribute('download')) return
      const href = a.getAttribute('href')
      if (!href || href.startsWith('#') || href.startsWith('mailto:') || href.startsWith('tel:')) return
      const url = new URL(a.href, location.href)
      if (url.origin !== location.origin || url.pathname === location.pathname) return
      const el = root.current
      if (!el || state.current !== 'idle') return
      e.preventDefault()
      e.stopPropagation()
      target.current = url.pathname
      state.current = 'covering'
      if (label.current) label.current.textContent = (a.textContent || url.pathname).replace(/\s+/g, ' ').trim().slice(0, 48)
      el.style.visibility = 'visible'
      const anim = el.animate([{ transform: 'translateY(100%)' }, { transform: 'translateY(0%)' }], {
        duration: 700,
        easing: EASE,
        fill: 'forwards',
      })
      el.querySelector('path')?.animate(
        [{ d: 'path("M0 14 Q50 -12 100 14 V100 H0 Z")' }, { d: 'path("M0 0 Q50 0 100 0 V100 H0 Z")' }],
        { duration: 700, easing: EASE, fill: 'forwards' }
      )
      anim.onfinish = () => {
        state.current = 'covered'
        if (location.pathname === target.current) reveal()
      }
      router.push(url.pathname + url.search + url.hash)
    }
    document.addEventListener('click', onClick, true)
    return () => document.removeEventListener('click', onClick, true)
  }, [reveal, router])

  // the new route has rendered
  React.useEffect(() => {
    if (state.current === 'covered' && pathname === target.current) reveal()
  }, [pathname, reveal])

  return (
    <div
      ref={root}
      aria-hidden
      className="pointer-events-none fixed inset-0 z-[120] flex items-center justify-center"
      style={{ visibility: 'hidden', transform: 'translateY(100%)' }}
    >
      <svg className="absolute inset-0 h-full w-full overflow-visible" viewBox="0 0 100 100" preserveAspectRatio="none">
        <path d="M0 14 Q50 -12 100 14 V100 H0 Z" fill="#0F0E12" />
      </svg>
      <span className="relative flex items-center gap-3 font-mono text-[13px] text-[#F3F1EC]/70">
        <span className="hv-sphere inline-block h-2.5 w-2.5 animate-pulse rounded-full" />
        <span ref={label} />
      </span>
    </div>
  )
}
