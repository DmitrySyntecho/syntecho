'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { ArrowRight, ArrowUpRight, ChevronDown } from 'lucide-react'
import { cn } from '@/lib/utils'

export type MenuItem = { name: string; href: string }
export type Menu = { id: string; label: string; hubHref?: string; hubLabel?: string; items: MenuItem[] }

/** Icon (public/icons/home) and picture (public/images/menu) for each destination. */
const META: Record<string, { icon: string; img: string }> = {
  '/web-development': { icon: 'web', img: 'web' },
  '/mobile-app-development': { icon: 'mobile', img: 'mobile' },
  '/ai-software-development': { icon: 'ai', img: 'ai' },
  '/saas-development': { icon: 'saas', img: 'saas' },
  '/enterprise-software-development': { icon: 'enterprise', img: 'enterprise' },
  '/erp-software-development': { icon: 'erp', img: 'erp' },
  '/it-services': { icon: 'it-services', img: 'it-services' },
  '/it-consulting': { icon: 'consulting', img: 'consulting' },
  '/it-outsourcing': { icon: 'outsourcing', img: 'outsourcing' },
  '/cloud-migration': { icon: 'cloud', img: 'cloud' },
  '/data-analytics': { icon: 'data', img: 'data' },
  '/offshore-software-development': { icon: 'offshore', img: 'offshore' },
  '/software-consulting': { icon: 'software-consulting', img: 'software-consulting' },
  '/solutions/sales-automation-system': { icon: 'sales', img: 'sales' },
  '/solutions/operations-management-system': { icon: 'workflows', img: 'operations' },
  '/solutions/business-intelligence-dashboard': { icon: 'visibility', img: 'bi' },
  '/solutions/ai-business-automation-system': { icon: 'automation', img: 'ai-automation' },
  '/solutions/client-portal-system': { icon: 'portal', img: 'portal' },
  '/solutions/erp-system-implementation': { icon: 'erp', img: 'erp-implementation' },
  '/healthcare-software-development': { icon: 'healthcare', img: 'healthcare' },
  '/fintech-software-development': { icon: 'finance', img: 'fintech' },
  '/logistics-software-development': { icon: 'logistics', img: 'logistics' },
  '/energy-software-development': { icon: 'energy', img: 'energy' },
  '/accounting-software-development': { icon: 'accounting', img: 'accounting' },
  '/ecommerce-software-development': { icon: 'ecommerce', img: 'ecommerce' },
  '/real-estate-software-development': { icon: 'realestate', img: 'realestate' },
  '/insurance-software-development': { icon: 'insurance', img: 'insurance' },
  '/education-software-development': { icon: 'education', img: 'education' },
  '/automotive-software-development': { icon: 'automotive', img: 'automotive' },
  '/travel-software-development': { icon: 'travel', img: 'travel' },
  '/tools': { icon: 'tools', img: 'tools' },
  '/comparisons': { icon: 'compare', img: 'compare' },
  '/work': { icon: 'cases', img: 'cases' },
  '/resources': { icon: 'blog', img: 'blog' },
  '/about': { icon: 'about', img: 'about' },
  '/team': { icon: 'team', img: 'team' },
  '/careers': { icon: 'careers', img: 'careers' },
  '/contact': { icon: 'contact', img: 'contact' },
  '/privacy-policy': { icon: 'privacy', img: 'legal' },
  '/terms-of-service': { icon: 'terms', img: 'legal' },
}

/** City-aware links look like /web-development/dallas, so match on the base path. */
export function metaFor(href: string) {
  const key = Object.keys(META).find((k) => href === k || href.startsWith(k + '/'))
  return key ? META[key] : { icon: 'custom', img: 'about' }
}

export function MenuIcon({ href, size = 40 }: { href: string; size?: number }) {
  const { icon } = metaFor(href)
  return (
    <span
      className="grid flex-none place-items-center rounded-[10px]"
      style={{ width: size, height: size, background: '#0a0816', boxShadow: '0 0 0 1px rgba(255,255,255,0.08) inset' }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={`/icons/home/${icon}.svg`} alt="" width={size * 0.7} height={size * 0.7} />
    </span>
  )
}

function Panel({ menu, open }: { menu: Menu; open: boolean }) {
  const [active, setActive] = useState(0)
  const [seen, setSeen] = useState(false) // mount the pictures on first open only
  useEffect(() => {
    if (open) setSeen(true)
    else setActive(0)
  }, [open])

  const twoCols = menu.items.length > 6
  const current = menu.items[active] ?? menu.items[0]
  const imgs = Array.from(new Set(menu.items.map((i) => metaFor(i.href).img)))

  return (
    <div
      className={cn(
        'rd-mega absolute left-1/2 top-full pt-3',
        twoCols ? 'w-[min(1080px,calc(100vw-48px))]' : 'w-[min(800px,calc(100vw-48px))]',
      )}
      data-open={open || undefined}
    >
      <div className="rd-mega-card grid gap-3 rounded-[22px] p-3" style={{ gridTemplateColumns: twoCols ? '1fr 360px' : '1fr 340px' }}>
        <div className="flex flex-col p-2">
          <div className={cn('grid gap-1', twoCols && 'grid-cols-2')}>
            {menu.items.map((item, i) => (
              <Link
                key={item.href}
                href={item.href}
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                className="rd-mega-item group flex items-center gap-3 rounded-[12px] p-2 pr-3"
                data-active={i === active || undefined}
                style={{ ['--i' as string]: i }}
              >
                <MenuIcon href={item.href} />
                <span className="flex-1 text-[14px] font-medium leading-tight">{item.name}</span>
                <ArrowRight className="rd-mega-arrow h-4 w-4 flex-none" />
              </Link>
            ))}
          </div>
          {menu.hubHref && (
            <Link
              href={menu.hubHref}
              className="mt-auto flex items-center gap-2 px-2 pt-4 text-[14px] font-medium text-[#a78bfa] transition-colors hover:text-white"
            >
              {menu.hubLabel ?? `View all ${menu.label.toLowerCase()}`}
              <ArrowRight className="h-4 w-4" />
            </Link>
          )}
        </div>

        <Link
          href={current.href}
          className="group relative block min-h-[300px] overflow-hidden rounded-[16px]"
          style={{ background: '#0a0816' }}
          tabIndex={-1}
          aria-hidden="true"
        >
          {seen &&
            imgs.map((img) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                key={img}
                src={`/images/menu/${img}.webp`}
                alt=""
                className="rd-mega-img absolute inset-0 h-full w-full object-cover"
                data-on={metaFor(current.href).img === img || undefined}
              />
            ))}
          <span className="absolute inset-0" style={{ background: 'linear-gradient(180deg, rgba(13,11,26,0) 45%, rgba(13,11,26,0.92) 100%)' }} />
          <span className="absolute inset-x-5 bottom-5 flex items-end justify-between gap-4">
            <span key={current.href} className="rd-mega-caption flex flex-col gap-1">
              <span className="font-mono text-[12px] text-white/55">{menu.label}</span>
              <span className="text-[18px] font-medium leading-tight text-white">{current.name}</span>
            </span>
            <span className="grid h-10 w-10 flex-none place-items-center rounded-full bg-white/10 text-white backdrop-blur transition-colors group-hover:bg-[#7c3aed]">
              <ArrowUpRight className="h-4 w-4" />
            </span>
          </span>
        </Link>
      </div>
    </div>
  )
}

export function MegaNav({ menus }: { menus: Menu[] }) {
  const [open, setOpen] = useState<string | null>(null)
  const closeTimer = useRef<number | undefined>(undefined)
  const pathname = usePathname()

  useEffect(() => setOpen(null), [pathname])
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(null)
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [])

  const enter = (id: string) => {
    window.clearTimeout(closeTimer.current)
    setOpen(id)
  }
  const leave = () => {
    window.clearTimeout(closeTimer.current)
    closeTimer.current = window.setTimeout(() => setOpen(null), 140)
  }

  return (
    <nav className="hidden items-center gap-0.5 lg:flex" aria-label="Main">
      {menus.map((m) => {
        const isOpen = open === m.id
        return (
          <div key={m.id} onMouseEnter={() => enter(m.id)} onMouseLeave={leave}>
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpen(isOpen ? null : m.id)}
              className={cn(
                'flex items-center gap-1.5 rounded-[10px] px-3 py-2 text-[14px] font-medium transition-colors',
                isOpen ? 'bg-foreground/[0.06] text-foreground' : 'text-foreground/75 hover:text-foreground',
              )}
            >
              {m.label}
              <ChevronDown className={cn('h-3.5 w-3.5 transition-transform duration-300', isOpen && 'rotate-180')} />
            </button>
            <Panel menu={m} open={isOpen} />
          </div>
        )
      })}
    </nav>
  )
}
