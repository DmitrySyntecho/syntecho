'use client'

import { useEffect } from 'react'
import { usePathname } from 'next/navigation'
import { rescanCtm } from '@/lib/ctm-client'

/**
 * Re-runs CallTrackingMetrics number swap after client-side navigations.
 * The CTM tracker (loaded via GTM) only scans on initial load; SPA route
 * changes need an explicit rescan so swapped numbers appear on new pages.
 */
export function CTMScanner() {
  const pathname = usePathname()

  useEffect(() => {
    const t1 = setTimeout(rescanCtm, 50)
    const t2 = setTimeout(rescanCtm, 400)
    const t3 = setTimeout(rescanCtm, 1200)
    return () => {
      clearTimeout(t1)
      clearTimeout(t2)
      clearTimeout(t3)
    }
  }, [pathname])

  return null
}
