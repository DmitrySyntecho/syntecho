'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Layers, Building2, Briefcase, Phone, ArrowRight } from 'lucide-react'
import { PHONE_TEL } from '@/lib/contact'

const items = [
  { href: '/services', label: 'Services', icon: Layers },
  { href: '/industries', label: 'Industries', icon: Building2 },
  { href: '/work', label: 'Work', icon: Briefcase },
]

/**
 * Phone-only bottom bar. Stays out of the way over the first block, then
 * slides in; it hides while you scroll down and comes back when you scroll up.
 */
export function MobileDock() {
  const pathname = usePathname()
  const [shown, setShown] = useState(false)
  const lastY = useRef(0)

  useEffect(() => {
    lastY.current = window.scrollY
    let raf = 0
    const update = () => {
      raf = 0
      const y = window.scrollY
      const first = document.querySelector('main section, section') as HTMLElement | null
      const pastFirst = y > (first ? first.offsetTop + first.offsetHeight - window.innerHeight * 0.6 : 600)
      const goingUp = y < lastY.current - 4
      const goingDown = y > lastY.current + 4
      if (!pastFirst) setShown(false)
      else if (goingUp) setShown(true)
      else if (goingDown) setShown(false)
      if (Math.abs(y - lastY.current) > 4) lastY.current = y
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      cancelAnimationFrame(raf)
    }
  }, [pathname])

  if (pathname?.startsWith('/techgap') || pathname?.startsWith('/card') || pathname?.startsWith('/styleguide') || pathname === '/pulse')
    return null

  return (
    <nav
      aria-label="Quick navigation"
      className="rd-dock fixed inset-x-3 z-40 lg:hidden"
      data-shown={shown || undefined}
      style={{ bottom: 'max(12px, env(safe-area-inset-bottom))' }}
    >
      <div className="flex items-center gap-1 rounded-[20px] p-1.5">
        {items.map(({ href, label, icon: Icon }) => {
          const active = pathname === href || pathname?.startsWith(href + '/')
          return (
            <Link
              key={href}
              href={href}
              className="flex flex-1 flex-col items-center gap-1 rounded-[14px] py-2 text-[11px] font-medium transition-colors"
              style={{ color: active ? '#fff' : 'var(--rd-on-dark-2)', background: active ? 'rgba(255,255,255,0.06)' : undefined }}
            >
              <Icon className="h-5 w-5" />
              {label}
            </Link>
          )
        })}
        <a
          href={PHONE_TEL}
          className="flex flex-1 flex-col items-center gap-1 rounded-[14px] py-2 text-[11px] font-medium"
          style={{ color: 'var(--rd-on-dark-2)' }}
        >
          <Phone className="h-5 w-5" />
          Call
        </a>
        <Link href="/contact" className="rd-btn rd-btn-primary h-[52px] flex-[1.6] gap-1.5 px-3 text-[13px]">
          Get a quote
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </nav>
  )
}
