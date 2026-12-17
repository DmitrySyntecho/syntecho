'use client'

import { useLayoutEffect, useEffect, useRef, type ReactNode, type ElementType } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

if (typeof window !== 'undefined') gsap.registerPlugin(ScrollTrigger)

const useIsoLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect

export const EASE = 'expo.out'

type From = 'left' | 'right' | 'up' | 'scale'

const OFFSET: Record<From, gsap.TweenVars> = {
  left: { x: -72, y: 0 },
  right: { x: 72, y: 0 },
  up: { y: 48 },
  scale: { scale: 0.94, y: 24 },
}

/**
 * Slides its children in once, when they scroll into view.
 * `stagger` targets direct children marked with [data-reveal-item].
 */
export function Reveal({
  children,
  from = 'up',
  delay = 0,
  stagger,
  className,
  as: Tag = 'div',
}: {
  children: ReactNode
  from?: From
  delay?: number
  stagger?: number
  className?: string
  as?: ElementType
}) {
  const ref = useRef<HTMLElement>(null)

  useIsoLayoutEffect(() => {
    const el = ref.current
    if (!el) return
    const ctx = gsap.context(() => {
      const targets = stagger ? el.querySelectorAll('[data-reveal-item]') : el
      gsap.from(targets, {
        ...OFFSET[from],
        opacity: 0,
        duration: 1.1,
        ease: EASE,
        delay,
        stagger: stagger ?? 0,
        clearProps: 'transform,opacity',
        scrollTrigger: { trigger: el, start: 'top 86%', once: true },
      })
    }, el)
    return () => ctx.revert()
  }, [from, delay, stagger])

  return (
    <Tag ref={ref} className={className}>
      {children}
    </Tag>
  )
}

/** Draws a line (scaleX or scaleY) as the section scrolls through. */
export function DrawLine({ className, axis = 'x' }: { className?: string; axis?: 'x' | 'y' }) {
  const ref = useRef<HTMLDivElement>(null)
  useIsoLayoutEffect(() => {
    const el = ref.current
    if (!el) return
    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        axis === 'x' ? { scaleX: 0 } : { scaleY: 0 },
        {
          ...(axis === 'x' ? { scaleX: 1 } : { scaleY: 1 }),
          ease: 'none',
          scrollTrigger: { trigger: el.parentElement, start: 'top 75%', end: 'bottom 55%', scrub: 0.6 },
        },
      )
    }, el)
    return () => ctx.revert()
  }, [axis])
  return <div ref={ref} className={className} style={{ transformOrigin: axis === 'x' ? 'left center' : 'center top' }} />
}

/**
 * Feeds the pointer position to every .rd-btn / .rd-card as --x / --y,
 * which their ::before light uses. One listener for the whole page.
 */
export function PointerLight() {
  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      const t = (e.target as Element | null)?.closest?.('.rd-btn, .rd-card') as HTMLElement | null
      if (!t) return
      const r = t.getBoundingClientRect()
      t.style.setProperty('--x', `${e.clientX - r.left}px`)
      t.style.setProperty('--y', `${e.clientY - r.top}px`)
    }
    document.addEventListener('pointermove', onMove, { passive: true })
    return () => document.removeEventListener('pointermove', onMove)
  }, [])
  return null
}
