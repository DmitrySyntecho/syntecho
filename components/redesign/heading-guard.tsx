'use client'

import { useEffect } from 'react'
import { usePathname } from 'next/navigation'

const MAX_LINES = 3
const MIN_PX: Record<string, number> = { H1: 24, H2: 20, H3: 14 }

/** Lines of text only (icons and buttons inside the heading don't count). */
function lineCount(el: HTMLElement) {
  const tops = new Set<number>()
  const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT)
  const r = document.createRange()
  for (let n = walker.nextNode(); n; n = walker.nextNode()) {
    if (!n.textContent?.trim()) continue
    r.selectNodeContents(n)
    for (const rect of r.getClientRects()) if (rect.width > 1) tops.add(Math.round(rect.top / 4))
  }
  return tops.size
}

function fitAll() {
  const heads = document.querySelectorAll<HTMLElement>('h1, h2, h3')
  heads.forEach((h) => {
    if (h.closest('header, nav, [data-no-fit]') || h.offsetParent === null) return
    if (h.dataset.fit) {
      h.style.fontSize = '' // start from the designed size again
      delete h.dataset.fit
    }
    // The text may sit in a span with its own size; start from what is actually rendered.
    const walker = document.createTreeWalker(h, NodeFilter.SHOW_TEXT, { acceptNode: (n) => (n.textContent?.trim() ? 1 : 3) })
    const firstText = walker.nextNode()
    const textEl = (firstText?.parentElement ?? h) as HTMLElement
    let size = parseFloat(getComputedStyle(textEl).fontSize)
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
    // Never touch the DOM before React has hydrated every boundary on the page,
    // or it reports an attribute mismatch: wait for load, then an idle moment.
    let t1 = 0
    let t2 = 0
    const start = () => {
      const idle = (cb: () => void) =>
        'requestIdleCallback' in window ? window.requestIdleCallback(cb, { timeout: 800 }) : (window as Window).setTimeout(cb, 300)
      idle(() => {
        run()
        t1 = window.setTimeout(run, 600)
        t2 = window.setTimeout(run, 1600)
      })
    }
    if (document.readyState === 'complete') start()
    else window.addEventListener('load', start, { once: true })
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
      window.removeEventListener('load', start)
    }
  }, [pathname])
  return null
}
