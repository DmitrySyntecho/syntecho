'use client'

import type { ReactNode } from 'react'
import { usePathname } from 'next/navigation'

/** Redesigned pages run on ink, so their footer switches to the dark token set. */
const REDESIGNED = new Set(['/'])

export function FooterTheme({ children }: { children: ReactNode }) {
  const pathname = usePathname()
  return <div className={pathname && REDESIGNED.has(pathname) ? 'dark text-foreground' : undefined}>{children}</div>
}
