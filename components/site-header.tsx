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
import { ThemeToggle } from '@/components/theme-toggle'
import { RegionSwitcher } from '@/components/region-switcher'
import { findCity, regionAwareHref, type City } from '@/lib/locations'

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

type DropdownKey = 'services' | 'solutions' | 'industries' | 'resources' | 'company'

interface NavDropdownItem {
  name: string
  href: string
  icon: React.ComponentType<{ className?: string; style?: React.CSSProperties }>
  color: string
}

interface DesktopDropdownProps {
  label: string
  id: DropdownKey
  icon: React.ComponentType<{ className?: string }>
  items?: NavDropdownItem[]
  itemsColumn1?: NavDropdownItem[]
  itemsColumn2?: NavDropdownItem[]
  hubHref?: string
  openDropdown: DropdownKey | null
  setOpenDropdown: (key: DropdownKey | null) => void
  wide?: boolean
  lightMode?: boolean
}

/* ────────────────────────────────────────────
   MEGA MENU DROPDOWN (2-column)
   ──────────────────────────────────────────── */

function MegaMenuDropdown({ label, id, icon: Icon, itemsColumn1, itemsColumn2, hubHref, openDropdown, setOpenDropdown, lightMode }: DesktopDropdownProps & { itemsColumn1: NavDropdownItem[], itemsColumn2: NavDropdownItem[] }) {
  return (
    <div
      className="group relative"
      onMouseEnter={() => setOpenDropdown(id)}
      onMouseLeave={() => setOpenDropdown(null)}
    >
      <Link
        href={hubHref || '#'}
        className="flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium transition-colors text-foreground/80 hover:text-foreground"
      >
        <Icon className="h-4 w-4 shrink-0 text-primary" />
        <span>{label}</span>
        <ChevronDown
          className={cn(
            'h-3.5 w-3.5 transition-transform group-hover:rotate-180 group-focus-within:rotate-180',
            openDropdown === id && 'rotate-180'
          )}
        />
      </Link>
      <div
        className={cn(
          'absolute top-full left-0 pt-2 transition-all duration-200 group-hover:pointer-events-auto group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:pointer-events-auto group-focus-within:translate-y-0 group-focus-within:opacity-100',
          openDropdown === id ? 'pointer-events-auto translate-y-0 opacity-100' : 'pointer-events-none -translate-y-2 opacity-0'
        )}
      >
        <div className="rounded-xl p-3 shadow-xl glass border border-border/50 shadow-black/10 w-[700px]">
          <div className="grid grid-cols-2 gap-6">
            <div className="space-y-1">
              {itemsColumn1.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-colors text-foreground/70 hover:bg-secondary hover:text-foreground"
                >
                  <item.icon className="h-4 w-4 shrink-0" style={{ color: item.color }} />
                  {item.name}
                </Link>
              ))}
            </div>
            <div className="space-y-1">
              {itemsColumn2.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-colors text-foreground/70 hover:bg-secondary hover:text-foreground"
                >
                  <item.icon className="h-4 w-4 shrink-0" style={{ color: item.color }} />
                  {item.name}
                </Link>
              ))}
            </div>
          </div>
          {hubHref && (
            <Link
              href={hubHref}
              className="mt-3 flex items-center gap-2 rounded-lg border-t border-border/30 px-3 pt-3 pb-2 text-sm font-medium text-primary transition-colors hover:text-primary/80"
            >
              View All Services <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          )}
        </div>
      </div>
    </div>
  )
}

/* ────────────────────────────────────────────
   DESKTOP DROPDOWN
   ──────────────────────────────────────────── */

function DesktopDropdown({ label, id, icon: Icon, items, hubHref, openDropdown, setOpenDropdown, wide, lightMode }: DesktopDropdownProps) {
  return (
    <div
      className="group relative"
      onMouseEnter={() => setOpenDropdown(id)}
      onMouseLeave={() => setOpenDropdown(null)}
    >
      {hubHref ? (
        <Link
          href={hubHref}
          className="flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium transition-colors text-foreground/80 hover:text-foreground"
        >
          <Icon className="h-4 w-4 shrink-0 text-primary" />
          <span>{label}</span>
          <ChevronDown
            className={cn(
              'h-3.5 w-3.5 transition-transform group-hover:rotate-180 group-focus-within:rotate-180',
              openDropdown === id && 'rotate-180'
            )}
          />
        </Link>
      ) : (
        <button
          type="button"
          className="flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium transition-colors text-foreground/80 hover:text-foreground"
        >
          <Icon className="h-4 w-4 shrink-0 text-primary" />
          <span>{label}</span>
          <ChevronDown
            className={cn(
              'h-3.5 w-3.5 transition-transform group-hover:rotate-180 group-focus-within:rotate-180',
              openDropdown === id && 'rotate-180'
            )}
          />
        </button>
      )}
      <div
        className={cn(
          'absolute top-full left-0 pt-2 transition-all duration-200 group-hover:pointer-events-auto group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:pointer-events-auto group-focus-within:translate-y-0 group-focus-within:opacity-100',
          openDropdown === id ? 'pointer-events-auto translate-y-0 opacity-100' : 'pointer-events-none -translate-y-2 opacity-0'
        )}
      >
        <div className={cn(
          'rounded-xl p-2 shadow-xl glass border border-border/50 shadow-black/10',
          wide ? 'w-80' : 'w-72'
        )}>
          {(items ?? []).map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-colors text-foreground/70 hover:bg-secondary hover:text-foreground"
            >
              <item.icon className="h-4 w-4 shrink-0" style={{ color: item.color }} />
              {item.name}
            </Link>
          ))}
          {hubHref && (
            <Link
              href={hubHref}
              className="mt-1 flex items-center gap-2 rounded-lg border-t border-border/30 px-3 pt-3 pb-2 text-sm font-medium text-primary transition-colors hover:text-primary/80"
            >
              View All <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          )}
        </div>
      </div>
    </div>
  )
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
        className="flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-sm font-semibold text-foreground/90"
      >
        {label}
        <ChevronDown className={cn('h-4 w-4 transition-transform', openKey === id && 'rotate-180')} />
      </button>
      <div className={cn('space-y-0.5 overflow-hidden transition-all duration-300', openKey === id ? 'max-h-[500px]' : 'max-h-0')}>
        {items.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            onClick={onNavigate}
            className="flex items-center gap-3 rounded-lg py-2 pl-6 pr-3 text-sm text-foreground/70 transition-colors hover:bg-secondary hover:text-foreground"
          >
            <item.icon className="h-4 w-4 shrink-0" style={{ color: item.color }} />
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
  const [openDropdown, setOpenDropdown] = useState<DropdownKey | null>(null)
  const [mobileAccordion, setMobileAccordion] = useState<string | null>(null)
  const pathname = usePathname()

  // Region-aware nav: when the user is on a city page, rewrite service/industry
  // links that have a /{service}/{city} combo so the active region is preserved.
  const city: City | null = findCity(pathname || '/')
  const withCity = (items: NavDropdownItem[]) =>
    items.map((i) => ({ ...i, href: regionAwareHref(i.href, city) }))

  // Theme-aware styling handled via CSS variables now
  const isLightPage = false // Deprecated - using CSS theme variables instead

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    setMobileMenuOpen(false)
    setOpenDropdown(null)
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

  // Redesign: the homepage runs on ink, so its header uses the dark token set.
  const isRedesign = pathname === '/'

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        isRedesign
          ? cn(
              'dark text-foreground',
              scrolled
                ? 'border-b border-white/10 bg-[#0d0b1a]/95 backdrop-blur-xl'
                : 'border-b border-transparent bg-transparent'
            )
          : scrolled
            ? 'glass border-b border-border/50 shadow-lg shadow-black/5'
            : 'bg-background/90 backdrop-blur-sm border-b border-border/20'
      )}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        {/* Logo */}
        <Link href="/" onClick={closeMobileMenu} className="flex items-center">
          <Image
            src="/images/syntecho-logo.svg"
            alt="Syntecho"
            width={162}
            height={65}
            className="h-10 w-auto"
            priority
          />
        </Link>

        {/* Desktop Nav — 6 dropdowns */}
        <nav className="hidden items-center gap-0.5 lg:flex">
          <MegaMenuDropdown label="Services" id="services" icon={Cog} itemsColumn1={withCity(servicesItemsColumn1)} itemsColumn2={withCity(servicesItemsColumn2)} hubHref="/services" openDropdown={openDropdown} setOpenDropdown={setOpenDropdown} lightMode={isLightPage} />
          <DesktopDropdown label="Solutions" id="solutions" icon={Workflow} items={solutionsItems} hubHref="/solutions" openDropdown={openDropdown} setOpenDropdown={setOpenDropdown} lightMode={isLightPage} />
          <MegaMenuDropdown label="Industries" id="industries" icon={Briefcase} itemsColumn1={withCity(industriesItemsColumn1)} itemsColumn2={withCity(industriesItemsColumn2)} hubHref="/industries" openDropdown={openDropdown} setOpenDropdown={setOpenDropdown} lightMode={isLightPage} />
          <DesktopDropdown label="Resources" id="resources" icon={BookOpen} items={resourcesItems} hubHref="/resources" openDropdown={openDropdown} setOpenDropdown={setOpenDropdown} lightMode={isLightPage} />
          <DesktopDropdown label="Company" id="company" icon={Users} items={companyItems} openDropdown={openDropdown} setOpenDropdown={setOpenDropdown} lightMode={isLightPage} />
        </nav>

        {/* CTA + Theme Toggle + Mobile Toggle */}
        <div className="flex items-center gap-3">
          <div className="hidden lg:block">
            <RegionSwitcher />
          </div>
          <div className="hidden lg:block">
            <ThemeToggle />
          </div>
          <Link
            href="/contact"
            className="hidden text-sm font-medium transition-colors lg:block text-foreground/70 hover:text-foreground"
          >
            Book a Call
          </Link>
          <Link
            href="/contact"
            className={cn(
              'hidden lg:inline-flex',
              isRedesign
                ? 'rd-btn rd-btn-primary rd-btn-sm'
                : 'rounded-xl bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-all hover:bg-primary/90 hover:shadow-lg hover:shadow-primary/25'
            )}
          >
            Get a Quote
          </Link>
          <div className="lg:hidden">
            <ThemeToggle />
          </div>
          <button
            className="rounded-lg p-2 transition-colors lg:hidden text-foreground/80 hover:text-foreground"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={cn(
          'overflow-hidden transition-all duration-300 lg:hidden',
          mobileMenuOpen ? 'max-h-[85vh] opacity-100' : 'max-h-0 opacity-0'
        )}
      >
        <div className="glass border-t border-border/50">
          <div className="mx-auto max-w-7xl space-y-1 overflow-y-auto px-6 py-4" style={{ maxHeight: '75vh' }}>
            <div className="mb-1 border-b border-border/30 pb-2">
              <RegionSwitcher />
            </div>
            <MobileAccordion label="Services" id="services" items={withCity(servicesItems)} openKey={mobileAccordion} toggle={toggleMobileAccordion} onNavigate={closeMobileMenu} />
            <MobileAccordion label="Solutions" id="solutions" items={solutionsItems} openKey={mobileAccordion} toggle={toggleMobileAccordion} onNavigate={closeMobileMenu} />
            <MobileAccordion label="Industries" id="industries" items={withCity(industriesItems)} openKey={mobileAccordion} toggle={toggleMobileAccordion} onNavigate={closeMobileMenu} />
            <MobileAccordion label="Resources" id="resources" items={resourcesItems} openKey={mobileAccordion} toggle={toggleMobileAccordion} onNavigate={closeMobileMenu} />
            <MobileAccordion label="Company" id="company" items={companyItems} openKey={mobileAccordion} toggle={toggleMobileAccordion} onNavigate={closeMobileMenu} />

            {/* Mobile CTA */}
            <div className="pt-4">
              <Link
                href="/contact"
                onClick={closeMobileMenu}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-medium text-primary-foreground"
              >
                Get a Quote <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}
