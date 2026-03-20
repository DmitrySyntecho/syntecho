'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import {
  Menu, X, ChevronDown, ArrowRight,
  Cog, Code, Workflow, LayoutDashboard, Headphones,
  Brain, Plug, GitBranch, Bot, BarChart3, ShieldCheck,
  Briefcase, Megaphone, Stethoscope, DollarSign, HardHat, CalendarCheck,
  BookOpen, FileText, CheckSquare, HelpCircle,
  Users, Route, Lock, Mail, Zap
} from 'lucide-react'
import { cn } from '@/lib/utils'

/* ────────────────────────────────────────────
   DROPDOWN DATA
   ──────────────────────────────────────────── */

const servicesItems = [
  { name: 'Custom Software Development', href: '/services/custom-software-development-services', icon: Code, color: 'oklch(0.58 0.23 290)' },
  { name: 'Software Development Consulting', href: '/services/software-development-consulting', icon: Users, color: 'oklch(0.7 0.18 250)' },
  { name: 'Custom Application Development', href: '/services/custom-application-development', icon: Code, color: 'oklch(0.72 0.15 195)' },
  { name: 'Portal Development', href: '/services/portal-development-services', icon: LayoutDashboard, color: 'oklch(0.75 0.18 60)' },
  { name: 'API Integration Services', href: '/services/api-integration-services', icon: Plug, color: 'oklch(0.72 0.19 145)' },
  { name: 'AI Automation Services', href: '/services/ai-automation-services', icon: Zap, color: 'oklch(0.72 0.19 145)' },
  { name: 'AI Agent Development', href: '/services/ai-agent-development-services', icon: Bot, color: 'oklch(0.72 0.15 195)' },
  { name: 'AI Integration Services', href: '/services/ai-integration-services', icon: Brain, color: 'oklch(0.58 0.23 290)' },
  { name: 'ERP Consulting', href: '/services/erp-consulting-services', icon: Cog, color: 'oklch(0.72 0.15 195)' },
  { name: 'ERP Implementation', href: '/services/erp-implementation-services', icon: Cog, color: 'oklch(0.75 0.18 60)' },
  { name: 'Odoo Consulting', href: '/services/odoo-consulting', icon: Plug, color: 'oklch(0.75 0.18 60)' },
  { name: 'Odoo Integration', href: '/services/odoo-integration-services', icon: Plug, color: 'oklch(0.75 0.18 60)' },
]

const solutionsItems = [
  { name: 'Sales Automation System', href: '/solutions/sales-automation-system', icon: BarChart3, color: 'oklch(0.72 0.19 145)' },
  { name: 'Operations Management', href: '/solutions/operations-management-system', icon: Workflow, color: 'oklch(0.72 0.15 195)' },
  { name: 'Business Intelligence', href: '/solutions/business-intelligence-dashboard', icon: BarChart3, color: 'oklch(0.58 0.23 290)' },
  { name: 'AI Business Automation', href: '/solutions/ai-business-automation-system', icon: Brain, color: 'oklch(0.7 0.18 250)' },
  { name: 'Client Portal System', href: '/solutions/client-portal-system', icon: LayoutDashboard, color: 'oklch(0.75 0.18 60)' },
  { name: 'ERP Implementation', href: '/solutions/erp-system-implementation', icon: Cog, color: 'oklch(0.7 0.19 340)' },
]

const locationsItems = [
  { name: 'West Palm Beach', href: '/locations/custom-software-development-west-palm-beach', icon: Route, color: 'oklch(0.72 0.19 145)' },
  { name: 'Orlando', href: '/locations/custom-software-development-orlando', icon: Route, color: 'oklch(0.72 0.15 195)' },
  { name: 'Tampa', href: '/locations/custom-software-development-tampa', icon: Route, color: 'oklch(0.58 0.23 290)' },
  { name: 'Raleigh', href: '/locations/custom-software-development-raleigh', icon: Route, color: 'oklch(0.7 0.18 250)' },
  { name: 'Nashville', href: '/locations/custom-software-development-nashville', icon: Route, color: 'oklch(0.75 0.18 60)' },
]

const industriesItems = [
  { name: 'Professional Services', href: '/industries/professional-services-software-development', icon: Briefcase, color: 'oklch(0.7 0.18 250)' },
  { name: 'Marketing Agencies', href: '/industries/marketing-agencies-software-development', icon: Megaphone, color: 'oklch(0.7 0.19 340)' },
  { name: 'Healthcare', href: '/industries/healthcare-software-development', icon: Stethoscope, color: 'oklch(0.72 0.15 195)' },
  { name: 'Finance & Lending', href: '/industries/finance-lending-operations-software', icon: DollarSign, color: 'oklch(0.72 0.19 145)' },
  { name: 'Construction & Trades', href: '/industries/construction-trades-software', icon: HardHat, color: 'oklch(0.75 0.18 60)' },
  { name: 'Events & Operations', href: '/industries/events-operations-software', icon: CalendarCheck, color: 'oklch(0.58 0.23 290)' },
  { name: 'Logistics & Supply Chain', href: '/industries/logistics-software-development', icon: Route, color: 'oklch(0.72 0.15 195)' },
  { name: 'Real Estate', href: '/industries/real-estate-software-development', icon: Briefcase, color: 'oklch(0.7 0.18 250)' },
  { name: 'Insurance', href: '/industries/insurance-software-development', icon: ShieldCheck, color: 'oklch(0.7 0.19 340)' },
]



const resourcesItems = [
  { name: 'Resources', href: '/resources', icon: BookOpen, color: 'oklch(0.72 0.15 195)' },
  { name: 'Tools', href: '/tools', icon: CheckSquare, color: 'oklch(0.58 0.23 290)' },
  { name: 'Comparisons', href: '/comparisons', icon: FileText, color: 'oklch(0.72 0.19 145)' },
  { name: 'Case Studies', href: '/work', icon: Briefcase, color: 'oklch(0.75 0.18 60)' },
]

const companyItems = [
  { name: 'For Consulting Firms', href: '/for-consulting-firms', icon: Briefcase, color: 'oklch(0.72 0.15 195)' },
  { name: 'About Us', href: '/about', icon: Users, color: 'oklch(0.72 0.15 195)' },
  { name: 'How We Work', href: '/how-we-work', icon: Route, color: 'oklch(0.58 0.23 290)' },
  { name: 'Security & Compliance', href: '/security', icon: Lock, color: 'oklch(0.72 0.19 145)' },
  { name: 'Contact', href: '/contact', icon: Mail, color: 'oklch(0.75 0.18 60)' },
]

/* ────────────────────────────────────────────
   TYPES
   ──────────────────────────────────────────── */

type DropdownKey = 'services' | 'solutions' | 'industries' | 'locations' | 'resources' | 'company'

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
  items: NavDropdownItem[]
  hubHref?: string
  openDropdown: DropdownKey | null
  setOpenDropdown: (key: DropdownKey | null) => void
  wide?: boolean
  lightMode?: boolean
}

/* ────────────────────────────────────────────
   DESKTOP DROPDOWN
   ──────────────────────────────────────────── */

function DesktopDropdown({ label, id, icon: Icon, items, hubHref, openDropdown, setOpenDropdown, wide, lightMode }: DesktopDropdownProps) {
  return (
    <div
      className="relative"
      onMouseEnter={() => setOpenDropdown(id)}
      onMouseLeave={() => setOpenDropdown(null)}
    >
      {hubHref ? (
        <Link
          href={hubHref}
          className="flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium transition-colors"
          style={lightMode ? { color: '#374151' } : undefined}
        >
          <Icon className="h-4 w-4 shrink-0" style={{ color: lightMode ? '#6d28d9' : 'oklch(0.72 0.19 290)' }} />
          <span>{label}</span>
          <ChevronDown className={cn('h-3.5 w-3.5 transition-transform', openDropdown === id && 'rotate-180')} />
        </Link>
      ) : (
        <button
          className="flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium transition-colors"
          style={lightMode ? { color: '#374151' } : undefined}
        >
          <Icon className="h-4 w-4 shrink-0" style={{ color: lightMode ? '#6d28d9' : 'oklch(0.72 0.19 290)' }} />
          <span>{label}</span>
          <ChevronDown className={cn('h-3.5 w-3.5 transition-transform', openDropdown === id && 'rotate-180')} />
        </button>
      )}
      <div
        className={cn(
          'absolute top-full left-0 pt-2 transition-all duration-200',
          openDropdown === id ? 'pointer-events-auto translate-y-0 opacity-100' : 'pointer-events-none -translate-y-2 opacity-0'
        )}
      >
        <div className={cn(
          'rounded-xl p-2 shadow-xl',
          lightMode
            ? 'border border-gray-200 bg-white shadow-black/10'
            : 'glass glow-border shadow-background/50',
          wide ? 'w-80' : 'w-72'
        )}>
          {items.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                'flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-colors',
                lightMode
                  ? 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                  : 'text-foreground/70 hover:bg-secondary hover:text-foreground'
              )}
            >
              <item.icon className="h-4 w-4 shrink-0" style={{ color: item.color }} />
              {item.name}
            </Link>
          ))}
          {hubHref && (
            <Link
              href={hubHref}
              className={cn(
                'mt-1 flex items-center gap-2 rounded-lg border-t px-3 pt-3 pb-2 text-sm font-medium text-primary transition-colors hover:text-primary/80',
                lightMode ? 'border-gray-100' : 'border-border/30'
              )}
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
}

function MobileAccordion({ label, id, items, openKey, toggle }: MobileAccordionProps) {
  return (
    <div className="space-y-1">
      <button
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

  // Detect if the page starts with a light background (e.g. resources, blog)
  const isLightPage = ['/resources', '/contact'].some((p) => pathname.startsWith(p))

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    setMobileMenuOpen(false)
    setOpenDropdown(null)
    setMobileAccordion(null)
  }, [pathname])

  const toggleMobileAccordion = (key: string) => {
    setMobileAccordion((prev) => (prev === key ? null : key))
  }

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        scrolled
          ? isLightPage
            ? 'border-b border-gray-200 bg-white shadow-lg shadow-black/5'
            : 'glass border-b border-border/50 shadow-lg shadow-background/50'
          : isLightPage
            ? 'bg-white'
            : 'bg-transparent'
      )}
      style={isLightPage ? { color: '#1f2937' } : undefined}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        {/* Logo */}
        <Link href="/" className="flex items-center">
          <Image
            src="/images/syntheco-logo.png"
            alt="Syntheco"
            width={320}
            height={160}
            className="h-20 w-auto -my-4"
            priority
            loading="eager"
          />
        </Link>

        {/* Desktop Nav — 6 dropdowns */}
        <nav className="hidden items-center gap-0.5 lg:flex">
          <DesktopDropdown label="Services" id="services" icon={Cog} items={servicesItems} hubHref="/services" openDropdown={openDropdown} setOpenDropdown={setOpenDropdown} lightMode={isLightPage} wide />
          <DesktopDropdown label="Solutions" id="solutions" icon={Workflow} items={solutionsItems} hubHref="/solutions" openDropdown={openDropdown} setOpenDropdown={setOpenDropdown} lightMode={isLightPage} />
          <DesktopDropdown label="Industries" id="industries" icon={Briefcase} items={industriesItems} hubHref="/industries" openDropdown={openDropdown} setOpenDropdown={setOpenDropdown} lightMode={isLightPage} />
          <DesktopDropdown label="Locations" id="locations" icon={Route} items={locationsItems} hubHref="/locations" openDropdown={openDropdown} setOpenDropdown={setOpenDropdown} lightMode={isLightPage} />
          <DesktopDropdown label="Resources" id="resources" icon={BookOpen} items={resourcesItems} hubHref="/resources" openDropdown={openDropdown} setOpenDropdown={setOpenDropdown} lightMode={isLightPage} />
          <DesktopDropdown label="Company" id="company" icon={Users} items={companyItems} openDropdown={openDropdown} setOpenDropdown={setOpenDropdown} lightMode={isLightPage} />
        </nav>

        {/* CTA + Mobile Toggle */}
        <div className="flex items-center gap-4">
          <Link
            href="/contact"
            className="hidden text-sm font-medium transition-colors lg:block"
            style={isLightPage ? { color: '#6b7280' } : undefined}
          >
            Book a Call
          </Link>
          <Link
            href="/assessment"
            className="hidden rounded-xl bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-all hover:bg-primary/90 hover:shadow-lg hover:shadow-primary/25 lg:block"
          >
            Get an Assessment
          </Link>
          <button
            className="rounded-lg p-2 transition-colors lg:hidden"
            style={isLightPage ? { color: '#374151' } : undefined}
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
            <MobileAccordion label="Services" id="services" items={servicesItems} openKey={mobileAccordion} toggle={toggleMobileAccordion} />
            <MobileAccordion label="Solutions" id="solutions" items={solutionsItems} openKey={mobileAccordion} toggle={toggleMobileAccordion} />
            <MobileAccordion label="Industries" id="industries" items={industriesItems} openKey={mobileAccordion} toggle={toggleMobileAccordion} />
            <MobileAccordion label="Locations" id="locations" items={locationsItems} openKey={mobileAccordion} toggle={toggleMobileAccordion} />
            <MobileAccordion label="Resources" id="resources" items={resourcesItems} openKey={mobileAccordion} toggle={toggleMobileAccordion} />
            <MobileAccordion label="Company" id="company" items={companyItems} openKey={mobileAccordion} toggle={toggleMobileAccordion} />

            {/* Mobile CTA */}
            <div className="pt-4">
              <Link
                href="/assessment"
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-medium text-primary-foreground"
              >
                Get an Assessment <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}
