'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import {
  Menu, X, ChevronDown, ArrowRight,
  Cog, Code, Workflow, LayoutDashboard,
  Brain, Plug, Bot, BarChart3, ShieldCheck,
  Briefcase, Megaphone, Stethoscope, DollarSign, HardHat, CalendarCheck,
  BookOpen, FileText, CheckSquare,
  Users, Route, Lock, Mail, Zap, ShoppingCart
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { rescanCtm } from '@/lib/ctm-client'
import { RegionSwitcher } from '@/components/region-switcher'
import { findCity, regionAwareHref, type City } from '@/lib/locations'
import { MegaNav, MenuIcon } from '@/components/redesign/mega-menu'

/* ────────────────────────────────────────────
   DROPDOWN DATA
   ──────────────────────────────────────────── */

const servicesItemsColumn1 = [
  { name: 'Web Development', href: '/web-development', icon: Code, color: 'oklch(0.7 0.18 250)' },
  { name: 'Mobile App Development', href: '/mobile-app-development', icon: Zap, color: 'oklch(0.72 0.15 195)' },
  { name: 'AI Software Development', href: '/ai-software-development', icon: Brain, color: 'oklch(0.72 0.19 145)' },
  { name: 'SaaS Development', href: '/saas-development', icon: Code, color: 'oklch(0.72 0.15 195)' },
  { name: 'Enterprise Software', href: '/enterprise-software-development', icon: Briefcase, color: 'oklch(0.75 0.18 60)' },
  { name: 'ERP & Odoo Development', href: '/erp-software-development', icon: Cog, color: 'oklch(0.58 0.23 290)' },
]

const servicesItemsColumn2 = [
  { name: 'IT Services', href: '/it-services', icon: Cog, color: 'oklch(0.7 0.18 250)' },
  { name: 'IT Consulting', href: '/it-consulting', icon: Users, color: 'oklch(0.72 0.15 195)' },
  { name: 'IT Outsourcing', href: '/it-outsourcing', icon: Plug, color: 'oklch(0.72 0.19 145)' },
  { name: 'Cloud Migration', href: '/cloud-migration', icon: Workflow, color: 'oklch(0.75 0.18 60)' },
  { name: 'Data Analytics', href: '/data-analytics', icon: BarChart3, color: 'oklch(0.58 0.23 290)' },
  { name: 'Offshore Software Development', href: '/offshore-software-development', icon: Route, color: 'oklch(0.7 0.18 250)' },
  { name: 'Software Consulting', href: '/software-consulting', icon: Briefcase, color: 'oklch(0.72 0.19 145)' },
]

// Combined for mobile
const servicesItems = [...servicesItemsColumn1, ...servicesItemsColumn2]

const industriesItemsColumn1 = [
  { name: 'Healthcare Software', href: '/healthcare-software-development', icon: Stethoscope, color: 'oklch(0.72 0.15 195)' },
  { name: 'Fintech Software', href: '/fintech-software-development', icon: DollarSign, color: 'oklch(0.72 0.19 145)' },
  { name: 'Logistics Software', href: '/logistics-software-development', icon: Route, color: 'oklch(0.75 0.18 60)' },
  { name: 'Energy Management Software', href: '/energy-software-development', icon: Zap, color: 'oklch(0.7 0.18 250)' },
  { name: 'Accounting Software', href: '/accounting-software-development', icon: BarChart3, color: 'oklch(0.72 0.19 145)' },
]

const industriesItemsColumn2 = [
  { name: 'Ecommerce Software', href: '/ecommerce-software-development', icon: ShoppingCart, color: 'oklch(0.72 0.15 195)' },
  { name: 'Real Estate Software', href: '/real-estate-software-development', icon: Briefcase, color: 'oklch(0.72 0.19 145)' },
  { name: 'Insurance Software', href: '/insurance-software-development', icon: ShieldCheck, color: 'oklch(0.75 0.18 60)' },
  { name: 'Education Software', href: '/education-software-development', icon: BookOpen, color: 'oklch(0.58 0.23 290)' },
  { name: 'Automotive Software', href: '/automotive-software-development', icon: Code, color: 'oklch(0.7 0.18 250)' },
  { name: 'Travel Software', href: '/travel-software-development', icon: Route, color: 'oklch(0.72 0.19 145)' },
]

// Combined for mobile
const industriesItems = [...industriesItemsColumn1, ...industriesItemsColumn2]

const solutionsItems = [
  { name: 'Sales Automation System', href: '/solutions/sales-automation-system', icon: BarChart3, color: 'oklch(0.72 0.19 145)' },
  { name: 'Operations Management', href: '/solutions/operations-management-system', icon: Workflow, color: 'oklch(0.72 0.15 195)' },
  { name: 'Business Intelligence', href: '/solutions/business-intelligence-dashboard', icon: BarChart3, color: 'oklch(0.58 0.23 290)' },
  { name: 'AI Business Automation', href: '/solutions/ai-business-automation-system', icon: Brain, color: 'oklch(0.7 0.18 250)' },
  { name: 'Client Portal System', href: '/solutions/client-portal-system', icon: LayoutDashboard, color: 'oklch(0.75 0.18 60)' },
  { name: 'ERP Implementation', href: '/solutions/erp-system-implementation', icon: Cog, color: 'oklch(0.7 0.19 340)' },
]


const resourcesItems = [
  { name: 'Tools', href: '/tools', icon: CheckSquare, color: 'oklch(0.58 0.23 290)' },
  { name: 'Comparisons', href: '/comparisons', icon: FileText, color: 'oklch(0.72 0.19 145)' },
  { name: 'Case Studies', href: '/work', icon: Briefcase, color: 'oklch(0.75 0.18 60)' },
  { name: 'Blog', href: '/resources', icon: BookOpen, color: 'oklch(0.72 0.15 195)' },
]

const companyItems = [
  { name: 'About Us', href: '/about', icon: Users, color: 'oklch(0.72 0.15 195)' },
  { name: 'Team', href: '/team', icon: Users, color: 'oklch(0.72 0.19 145)' },
  { name: 'Careers', href: '/careers', icon: Briefcase, color: 'oklch(0.72 0.19 145)' },
  { name: 'Contact', href: '/contact', icon: Mail, color: 'oklch(0.75 0.18 60)' },
  { name: 'Privacy Policy', href: '/privacy-policy', icon: Lock, color: 'oklch(0.58 0.23 290)' },
  { name: 'Terms of Service', href: '/terms-of-service', icon: FileText, color: 'oklch(0.7 0.18 250)' },
]

/* ────────────────────────────────────────────
   TYPES
   ──────────────────────────────────────────── */


interface NavDropdownItem {
  name: string
  href: string
  icon: React.ComponentType<{ className?: string; style?: React.CSSProperties }>
  color: string
}


/* ────────────────────────────────────────────
   MOBILE ACCORDION
   ──────────────────────────────────────────── */

interface MobileAccordionProps {
  label: string
  id: string
  items: NavDropdownItem[]
  openKey: string | null
  toggle: (key: string) => void
  onNavigate: () => void
}

function MobileAccordion({ label, id, items, openKey, toggle, onNavigate }: MobileAccordionProps) {
  return (
    <div className="space-y-1">
      <button
        type="button"
        onClick={() => toggle(id)}
        className="flex w-full items-center justify-between rounded-[12px] px-3 py-3 text-[15px] font-medium text-[color:var(--rd-text)]"
      >
        {label}
        <ChevronDown className={cn('h-4 w-4 transition-transform', openKey === id && 'rotate-180')} />
      </button>
      <div className={cn('space-y-0.5 overflow-hidden transition-all duration-300', openKey === id ? 'max-h-[900px]' : 'max-h-0')}>
        {items.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            onClick={onNavigate}
            className="flex items-center gap-3 rounded-[12px] py-2 pl-3 pr-3 text-[14px] text-[color:var(--rd-text-2)] transition-colors hover:bg-[color:var(--rd-paper)] hover:text-[color:var(--rd-text)]"
          >
            <MenuIcon href={item.href} size={32} />
            {item.name}
          </Link>
        ))}
      </div>
    </div>
  )
}

/* ────────────────────────────────────────────
   HEADER
   ──────────────────────────────────────────── */

export function SiteHeader() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [mobileAccordion, setMobileAccordion] = useState<string | null>(null)
  const pathname = usePathname()

  // Region-aware nav: when the user is on a city page, rewrite service/industry
  // links that have a /{service}/{city} combo so the active region is preserved.
  const city: City | null = findCity(pathname || '/')
  const withCity = (items: NavDropdownItem[]) =>
    items.map((i) => ({ ...i, href: regionAwareHref(i.href, city) }))


  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    setMobileMenuOpen(false)
    setMobileAccordion(null)

    if (document.activeElement instanceof HTMLElement) {
      document.activeElement.blur()
    }
  }, [pathname])

  // CTM swap when mobile menu opens (late DOM missed by initial scan)
  useEffect(() => {
    if (!mobileMenuOpen) return
    const t1 = setTimeout(rescanCtm, 50)
    const t2 = setTimeout(rescanCtm, 400)
    return () => {
      clearTimeout(t1)
      clearTimeout(t2)
    }
  }, [mobileMenuOpen])

  const toggleMobileAccordion = (key: string) => {
    setMobileAccordion((prev) => (prev === key ? null : key))
  }

  const closeMobileMenu = () => {
    setMobileMenuOpen(false)
    setMobileAccordion(null)
  }

  // Standalone landing pages (e.g. the QR-scanned Technology Gap Scanner and
  // the conference contact card) render without the marketing chrome.
  // /pulse is a rewrite onto /techgap/scan: the server renders the rewritten
  // path but usePathname() reports /pulse on the client, so it must be listed
  // explicitly or the header reappears after hydration (and mismatches SSR).
  // /styleguide brings its own sticky bar and sidebar, so the marketing header
  // would fight it for the top of the viewport.
  if (
    pathname?.startsWith('/techgap') ||
    pathname?.startsWith('/card') ||
    pathname?.startsWith('/styleguide') ||
    pathname === '/pulse'
  )
    return null

  return (
    <header className="rd-header fixed inset-x-0 top-0 z-50 px-3 pt-3 md:px-5 md:pt-4" data-scrolled={scrolled || undefined}>
      <div className="rd-header-bar relative mx-auto flex h-16 max-w-[1240px] items-center justify-between gap-4 rounded-[18px] pl-4 pr-2.5 md:pl-5">
        <Link href="/" onClick={closeMobileMenu} className="flex flex-none items-center" aria-label="Syntecho home">
          <Image src="/images/syntecho-logo.svg" alt="Syntecho" width={162} height={65} className="h-9 w-auto" priority />
        </Link>

        <MegaNav
          menus={[
            { id: 'services', label: 'Services', hubHref: '/services', items: withCity(servicesItems) },
            { id: 'solutions', label: 'Solutions', hubHref: '/solutions', items: solutionsItems },
            { id: 'industries', label: 'Industries', hubHref: '/industries', items: withCity(industriesItems) },
            { id: 'resources', label: 'Resources', hubHref: '/resources', hubLabel: 'All resources', items: resourcesItems },
            { id: 'company', label: 'Company', items: companyItems },
          ]}
        />

        <div className="flex flex-none items-center gap-1.5">
          <div className="hidden xl:block">
            <RegionSwitcher />
          </div>
          <Link href="/contact" className="rd-nav-link hidden rounded-[10px] px-3 py-2 text-[14px] font-medium lg:block">
            Book a call
          </Link>
          <Link href="/contact" className="rd-btn rd-btn-primary rd-btn-sm hidden lg:inline-flex">
            Get a quote
          </Link>
          <button
            type="button"
            className="grid h-11 w-11 place-items-center rounded-[12px] transition-colors lg:hidden"
            style={{ background: 'var(--rd-paper)', color: 'var(--rd-text)' }}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        className={cn(
          'mx-auto mt-2 max-w-[1240px] overflow-hidden rounded-[18px] transition-all duration-500 lg:hidden',
          mobileMenuOpen ? 'max-h-[80vh] opacity-100' : 'pointer-events-none max-h-0 opacity-0'
        )}
        style={{ background: '#fff', boxShadow: '0 0 0 1px rgba(13,11,26,0.07), 0 24px 50px -20px rgba(13,11,26,0.35)' }}
      >
        <div className="flex flex-col gap-1 overflow-y-auto p-3" style={{ maxHeight: '78vh' }}>
          <div className="border-b pb-2" style={{ borderColor: 'var(--rd-line)' }}>
            <RegionSwitcher />
          </div>
          <MobileAccordion label="Services" id="services" items={withCity(servicesItems)} openKey={mobileAccordion} toggle={toggleMobileAccordion} onNavigate={closeMobileMenu} />
          <MobileAccordion label="Solutions" id="solutions" items={solutionsItems} openKey={mobileAccordion} toggle={toggleMobileAccordion} onNavigate={closeMobileMenu} />
          <MobileAccordion label="Industries" id="industries" items={withCity(industriesItems)} openKey={mobileAccordion} toggle={toggleMobileAccordion} onNavigate={closeMobileMenu} />
          <MobileAccordion label="Resources" id="resources" items={resourcesItems} openKey={mobileAccordion} toggle={toggleMobileAccordion} onNavigate={closeMobileMenu} />
          <MobileAccordion label="Company" id="company" items={companyItems} openKey={mobileAccordion} toggle={toggleMobileAccordion} onNavigate={closeMobileMenu} />
          <Link href="/contact" onClick={closeMobileMenu} className="rd-btn rd-btn-primary mt-3 w-full">
            Get a quote <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </header>
  )
}
