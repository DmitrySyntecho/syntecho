'use client'

import { useEffect } from 'react'
import { usePathname } from 'next/navigation'

const MAX_LINES = 3
const MIN_PX: Record<string, number> = { H1: 24, H2: 22, H3: 16 }

function lineCount(el: HTMLElement) {
  const r = document.createRange()
  r.selectNodeContents(el)
  const tops = new Set<number>()
  for (const rect of r.getClientRects()) if (rect.width > 1) tops.add(Math.round(rect.top))
  return tops.size
}

function fitAll() {
  const heads = document.querySelectorAll<HTMLElement>('h1, h2, h3')
  heads.forEach((h) => {
    if (h.closest('header, nav, [data-no-fit]') || h.offsetParent === null) return
    if (h.dataset.fit) h.style.fontSize = '' // start from the designed size again
    let size = parseFloat(getComputedStyle(h).fontSize)
    const min = MIN_PX[h.tagName] ?? 16
    let guard = 0
    while (lineCount(h) > MAX_LINES && size > min && guard++ < 40) {
      size -= 1
      h.style.fontSize = `${size}px`
      h.dataset.fit = '1'
    }
  })
}

/**
 * Site rule: no heading wraps past 3 lines on any screen. Long SEO titles
 * keep their words; the heading steps its size down until it fits.
 */
export function HeadingGuard() {
  const pathname = usePathname()
  useEffect(() => {
    let raf = 0
    const run = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(fitAll)
    }
    run()
    const t1 = window.setTimeout(run, 300)
    const t2 = window.setTimeout(run, 1200)
    document.fonts?.ready.then(run)
    let rt = 0
    const onResize = () => {
      window.clearTimeout(rt)
      rt = window.setTimeout(run, 120)
    }
    window.addEventListener('resize', onResize)
    return () => {
      cancelAnimationFrame(raf)
      window.clearTimeout(t1)
      window.clearTimeout(t2)
      window.clearTimeout(rt)
      window.removeEventListener('resize', onResize)
    }
  }, [pathname])
  return null
}
