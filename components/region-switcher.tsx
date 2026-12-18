'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { MapPin, ChevronDown, Check } from 'lucide-react'
import { cn } from '@/lib/utils'
import { CITIES, findCity, switchCityHref } from '@/lib/locations'

/**
 * Region switcher: lets the user change the active city while staying on the
 * same page type (service combo, city hub, or service root). "All locations"
 * clears the city. See lib/locations.ts switchCityHref for the routing rules.
 */
export function RegionSwitcher({ className }: { className?: string }) {
  const pathname = usePathname() || '/'
  const active = findCity(pathname)
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) return
    const onClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('mousedown', onClick)
    return () => document.removeEventListener('mousedown', onClick)
  }, [open])

  // Close on navigation
  useEffect(() => {
    setOpen(false)
  }, [pathname])

  return (
    <div className={cn('relative', className)} ref={ref}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-haspopup="true"
        aria-expanded={open}
        className="rd-nav-link flex items-center gap-1.5 rounded-[10px] px-3 py-2 text-[14px] font-medium"
      >
        <MapPin className="h-4 w-4 shrink-0 text-[#7c3aed]" />
        <span>{active ? active.name : 'All locations'}</span>
        <ChevronDown className={cn('h-3.5 w-3.5 transition-transform', open && 'rotate-180')} />
      </button>

      <div
        className={cn(
          'absolute right-0 top-full z-50 pt-2 transition-all duration-200',
          open ? 'pointer-events-auto translate-y-0 opacity-100' : 'pointer-events-none -translate-y-2 opacity-0'
        )}
      >
        <div className="min-w-60 rounded-[16px] bg-white p-2 shadow-[0_0_0_1px_rgba(13,11,26,0.07),0_30px_60px_-24px_rgba(13,11,26,0.35)]">
          {CITIES.map((c) => (
            <Link
              key={c.slug}
              href={switchCityHref(pathname, c)}
              className="flex items-center justify-between gap-3 rounded-[10px] px-3 py-2.5 text-[14px] text-[#4d4a62] transition-colors hover:bg-[#f6f5fa] hover:text-[#0d0b1a]"
            >
              <span>
                {c.name}
                <span className="text-[#7a778f]">, {c.state}</span>
              </span>
              {active?.slug === c.slug && <Check className="h-4 w-4 shrink-0 text-[#7c3aed]" />}
            </Link>
          ))}
          <Link
            href={switchCityHref(pathname, null)}
            className="mt-1 flex items-center gap-3 rounded-[10px] border-t border-[#e4e2ee] px-3 pt-3 pb-2 text-[14px] font-medium text-[#4d4a62] transition-colors hover:text-[#0d0b1a]"
          >
            All locations
            {!active && <Check className="ml-auto h-4 w-4 shrink-0 text-[#7c3aed]" />}
          </Link>
        </div>
      </div>
    </div>
  )
}
