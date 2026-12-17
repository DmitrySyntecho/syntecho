'use client'

import type { ReactNode } from 'react'
import { usePathname } from 'next/navigation'

/** Redesigned pages run on ink, so their footer switches to the dark token set. */
const REDESIGNED = new Set<string>() // footer stays light for now (more light, per review)

export function FooterTheme({ children }: { children: ReactNode }) {
  const pathname = usePathname()
  return <div className={pathname && REDESIGNED.has(pathname) ? 'dark text-foreground' : undefined}>{children}</div>
}
