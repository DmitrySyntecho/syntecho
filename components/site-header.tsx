'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  Menu, X, ChevronDown, Code2, ArrowRight,
  Cog, Code, Workflow, LayoutDashboard, Headphones,
  Brain, Plug, GitBranch, Bot, BarChart3, ShieldCheck,
  Briefcase, Factory, Building2, Hammer, Calendar, BookOpen,
  Layers, Sparkles, FolderOpen, Route, FileText
} from 'lucide-react'
import { cn } from '@/lib/utils'

const services = [
  { name: 'Business Systems Engineering', href: '/services/business-systems-engineering', icon: Cog, color: 'oklch(0.72 0.15 195)' },
  { name: 'Custom Software Development', href: '/services/custom-software-development', icon: Code, color: 'oklch(0.58 0.23 290)' },
  { name: 'Automation & Integrations', href: '/services/automation-integrations', icon: Workflow, color: 'oklch(0.72 0.19 145)' },
  { name: 'Portals & Dashboards', href: '/services/portals-dashboards', icon: LayoutDashboard, color: 'oklch(0.75 0.18 60)' },
  { name: 'Support & Scale', href: '/services/support-scale', icon: Headphones, color: 'oklch(0.7 0.19 340)' },
]

const aiAutomation = [
  { name: 'AI Overview', href: '/ai-automation/overview', icon: Brain, color: 'oklch(0.72 0.15 195)' },
  { name: 'AI Integration', href: '/ai-automation/integration', icon: Plug, color: 'oklch(0.58 0.23 290)' },
  { name: 'AI Workflow Automation', href: '/ai-automation/workflows', icon: GitBranch, color: 'oklch(0.72 0.19 145)' },
  { name: 'AI Agents for Operations', href: '/ai-automation/ai-agents', icon: Bot, color: 'oklch(0.75 0.18 60)' },
  { name: 'AI Reporting & Insights', href: '/ai-automation/reporting-insights', icon: BarChart3, color: 'oklch(0.7 0.19 340)' },
  { name: 'AI Security & Governance', href: '/ai-automation/security-governance', icon: ShieldCheck, color: 'oklch(0.7 0.18 250)' },
]

export function SiteHeader() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [openDropdown, setOpenDropdown] = useState<string | null>(null)
  const [mobileAccordion, setMobileAccordion] = useState<string | null>(null)
  const pathname = usePathname()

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
        scrolled ? 'glass border-b border-border/50 shadow-lg shadow-background/50' : 'bg-transparent'
      )}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/20 ring-1 ring-primary/30">
            <Code2 className="h-5 w-5 text-primary" />
          </div>
          <span className="text-xl font-bold tracking-tight text-foreground">Vectris</span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-0.5 lg:flex">
          {/* Services Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setOpenDropdown('services')}
            onMouseLeave={() => setOpenDropdown(null)}
          >
            <Link
              href="/services"
              className="flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium text-foreground/80 transition-colors hover:text-foreground"
            >
              <Layers className="h-4 w-4 text-primary" />
              Services <ChevronDown className={cn('h-3.5 w-3.5 transition-transform', openDropdown === 'services' && 'rotate-180')} />
            </Link>
            <div
              className={cn(
                'absolute top-full left-0 pt-2 transition-all duration-200',
                openDropdown === 'services' ? 'pointer-events-auto translate-y-0 opacity-100' : 'pointer-events-none -translate-y-2 opacity-0'
              )}
            >
              <div className="glass glow-border w-72 rounded-xl p-2 shadow-xl shadow-background/50">
                {services.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-foreground/70 transition-colors hover:bg-secondary hover:text-foreground"
                  >
                    <item.icon className="h-4 w-4 shrink-0" style={{ color: item.color }} />
                    {item.name}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* AI Automation Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setOpenDropdown('ai')}
            onMouseLeave={() => setOpenDropdown(null)}
          >
            <Link
              href="/ai-automation"
              className="flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium text-foreground/80 transition-colors hover:text-foreground"
            >
              <Sparkles className="h-4 w-4 text-accent" />
              AI Automation <ChevronDown className={cn('h-3.5 w-3.5 transition-transform', openDropdown === 'ai' && 'rotate-180')} />
            </Link>
            <div
              className={cn(
                'absolute top-full left-0 pt-2 transition-all duration-200',
                openDropdown === 'ai' ? 'pointer-events-auto translate-y-0 opacity-100' : 'pointer-events-none -translate-y-2 opacity-0'
              )}
            >
              <div className="glass glow-border w-72 rounded-xl p-2 shadow-xl shadow-background/50">
                {aiAutomation.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-foreground/70 transition-colors hover:bg-secondary hover:text-foreground"
                  >
                    <item.icon className="h-4 w-4 shrink-0" style={{ color: item.color }} />
                    {item.name}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          <Link
            href="/industries"
            className="flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium text-foreground/80 transition-colors hover:text-foreground"
          >
            <Factory className="h-4 w-4 text-primary" />
            Industries
          </Link>

          <Link
            href="/work"
            className="flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium text-foreground/80 transition-colors hover:text-foreground"
          >
            <FolderOpen className="h-4 w-4 text-primary" />
            Work
          </Link>

          <Link
            href="/how-we-work"
            className="flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium text-foreground/80 transition-colors hover:text-foreground"
          >
            <Route className="h-4 w-4 text-primary" />
            How We Work
          </Link>

          <Link
            href="/resources"
            className="flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium text-foreground/80 transition-colors hover:text-foreground"
          >
            <FileText className="h-4 w-4 text-primary" />
            Resources
          </Link>

          <Link
            href="/contact"
            className="flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium text-foreground/80 transition-colors hover:text-foreground"
          >
            Contact
          </Link>
        </nav>

        {/* CTAs + Mobile Toggle */}
        <div className="flex items-center gap-4">
          <Link
            href="/contact"
            className="hidden text-sm font-medium text-foreground/70 transition-colors hover:text-foreground lg:block"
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
            className="rounded-lg p-2 text-foreground/80 transition-colors hover:text-foreground lg:hidden"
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
            {/* Services Accordion */}
            <div className="space-y-1">
              <button
                onClick={() => toggleMobileAccordion('services')}
                className="flex w-full items-center justify-between rounded-lg px-3 py-2 text-sm font-semibold text-foreground/90"
              >
                <span className="flex items-center gap-2">
                  <Layers className="h-4 w-4 text-primary" />
                  Services
                </span>
                <ChevronDown className={cn('h-4 w-4 transition-transform', mobileAccordion === 'services' && 'rotate-180')} />
              </button>
              <div className={cn('space-y-1 overflow-hidden transition-all', mobileAccordion === 'services' ? 'max-h-96' : 'max-h-0')}>
                {services.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="flex items-center gap-3 rounded-lg px-6 py-2 text-sm text-foreground/80 transition-colors hover:bg-secondary hover:text-foreground"
                  >
                    <item.icon className="h-4 w-4 shrink-0" style={{ color: item.color }} />
                    {item.name}
                  </Link>
                ))}
              </div>
            </div>

            {/* AI Automation Accordion */}
            <div className="space-y-1">
              <button
                onClick={() => toggleMobileAccordion('ai')}
                className="flex w-full items-center justify-between rounded-lg px-3 py-2 text-sm font-semibold text-foreground/90"
              >
                <span className="flex items-center gap-2">
                  <Sparkles className="h-4 w-4 text-accent" />
                  AI Automation
                </span>
                <ChevronDown className={cn('h-4 w-4 transition-transform', mobileAccordion === 'ai' && 'rotate-180')} />
              </button>
              <div className={cn('space-y-1 overflow-hidden transition-all', mobileAccordion === 'ai' ? 'max-h-96' : 'max-h-0')}>
                {aiAutomation.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="flex items-center gap-3 rounded-lg px-6 py-2 text-sm text-foreground/80 transition-colors hover:bg-secondary hover:text-foreground"
                  >
                    <item.icon className="h-4 w-4 shrink-0" style={{ color: item.color }} />
                    {item.name}
                  </Link>
                ))}
              </div>
            </div>

            {/* Direct Links */}
            <div className="space-y-1 pt-2">
              <Link href="/industries" className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-semibold text-foreground/90 hover:bg-secondary hover:text-foreground">
                <Factory className="h-4 w-4 shrink-0 text-primary" />Industries
              </Link>
              <Link href="/work" className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-semibold text-foreground/90 hover:bg-secondary hover:text-foreground">
                <FolderOpen className="h-4 w-4 shrink-0 text-primary" />Work
              </Link>
              <Link href="/how-we-work" className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-semibold text-foreground/90 hover:bg-secondary hover:text-foreground">
                <Route className="h-4 w-4 shrink-0 text-primary" />How We Work
              </Link>
              <Link href="/resources" className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-semibold text-foreground/90 hover:bg-secondary hover:text-foreground">
                <FileText className="h-4 w-4 shrink-0 text-primary" />Resources
              </Link>
              <Link href="/contact" className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-semibold text-foreground/90 hover:bg-secondary hover:text-foreground">
                Contact
              </Link>
            </div>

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
