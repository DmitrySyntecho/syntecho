'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Menu, X, ChevronDown, Code2, ArrowRight } from 'lucide-react'
import { cn } from '@/lib/utils'

const services = [
  { name: 'Custom Software Development', href: '/services/custom-software-development' },
  { name: 'CRM Integration', href: '/services/crm-integration' },
  { name: 'Call Tracking & Attribution', href: '/services/call-tracking-attribution' },
  { name: 'Payments & Accounting', href: '/services/payments-accounting' },
  { name: 'API Integrations & Automation', href: '/services/api-integrations' },
  { name: 'Cloud, Performance & Security', href: '/services/cloud-performance-security' },
]

const solutions = [
  { name: 'Lead-to-Cash Systems', href: '/solutions#lead-to-cash' },
  { name: 'Customer Portals', href: '/solutions#customer-portals' },
  { name: 'Internal Tools', href: '/solutions#internal-tools' },
  { name: 'Data Sync', href: '/solutions#data-sync' },
  { name: 'High-Traffic Websites', href: '/solutions#high-traffic' },
]

const company = [
  { name: 'About Us', href: '/about' },
  { name: 'Case Studies', href: '/case-studies' },
]

export function SiteHeader() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [openDropdown, setOpenDropdown] = useState<string | null>(null)
  const pathname = usePathname()

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    setMobileMenuOpen(false)
    setOpenDropdown(null)
  }, [pathname])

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
        <nav className="hidden items-center gap-1 lg:flex">
          {/* Services Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setOpenDropdown('services')}
            onMouseLeave={() => setOpenDropdown(null)}
          >
            <Link
              href="/services"
              className="flex items-center gap-1 rounded-lg px-3 py-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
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
                    className="flex items-center rounded-lg px-3 py-2.5 text-sm text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
                  >
                    {item.name}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* Solutions Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setOpenDropdown('solutions')}
            onMouseLeave={() => setOpenDropdown(null)}
          >
            <Link
              href="/solutions"
              className="flex items-center gap-1 rounded-lg px-3 py-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              Solutions <ChevronDown className={cn('h-3.5 w-3.5 transition-transform', openDropdown === 'solutions' && 'rotate-180')} />
            </Link>
            <div
              className={cn(
                'absolute top-full left-0 pt-2 transition-all duration-200',
                openDropdown === 'solutions' ? 'pointer-events-auto translate-y-0 opacity-100' : 'pointer-events-none -translate-y-2 opacity-0'
              )}
            >
              <div className="glass glow-border w-60 rounded-xl p-2 shadow-xl shadow-background/50">
                {solutions.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="flex items-center rounded-lg px-3 py-2.5 text-sm text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
                  >
                    {item.name}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          <Link
            href="/technologies"
            className="rounded-lg px-3 py-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            Technologies
          </Link>

          <Link
            href="/case-studies"
            className="rounded-lg px-3 py-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            Case Studies
          </Link>

          {/* Company Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setOpenDropdown('company')}
            onMouseLeave={() => setOpenDropdown(null)}
          >
            <button className="flex items-center gap-1 rounded-lg px-3 py-2 text-sm text-muted-foreground transition-colors hover:text-foreground">
              Company <ChevronDown className={cn('h-3.5 w-3.5 transition-transform', openDropdown === 'company' && 'rotate-180')} />
            </button>
            <div
              className={cn(
                'absolute top-full right-0 pt-2 transition-all duration-200',
                openDropdown === 'company' ? 'pointer-events-auto translate-y-0 opacity-100' : 'pointer-events-none -translate-y-2 opacity-0'
              )}
            >
              <div className="glass glow-border w-48 rounded-xl p-2 shadow-xl shadow-background/50">
                {company.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="flex items-center rounded-lg px-3 py-2.5 text-sm text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
                  >
                    {item.name}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </nav>

        {/* CTA + Mobile Toggle */}
        <div className="flex items-center gap-3">
          <Link
            href="/contact"
            className="hidden rounded-xl bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-all hover:bg-primary/90 hover:shadow-lg hover:shadow-primary/25 lg:block"
          >
            Talk to an Engineer
          </Link>
          <button
            className="rounded-lg p-2 text-muted-foreground transition-colors hover:text-foreground lg:hidden"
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
          mobileMenuOpen ? 'max-h-[80vh] opacity-100' : 'max-h-0 opacity-0'
        )}
      >
        <div className="glass border-t border-border/50">
          <div className="mx-auto max-w-7xl space-y-1 px-6 py-4">
            <div className="space-y-1">
              <p className="px-3 py-1 text-xs font-semibold uppercase tracking-wider text-muted-foreground">Services</p>
              {services.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="block rounded-lg px-3 py-2 text-sm text-foreground/80 transition-colors hover:bg-secondary hover:text-foreground"
                >
                  {item.name}
                </Link>
              ))}
            </div>
            <div className="space-y-1 pt-3">
              <p className="px-3 py-1 text-xs font-semibold uppercase tracking-wider text-muted-foreground">Solutions</p>
              {solutions.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="block rounded-lg px-3 py-2 text-sm text-foreground/80 transition-colors hover:bg-secondary hover:text-foreground"
                >
                  {item.name}
                </Link>
              ))}
            </div>
            <div className="space-y-1 pt-3">
              <Link href="/technologies" className="block rounded-lg px-3 py-2 text-sm text-foreground/80 hover:bg-secondary hover:text-foreground">Technologies</Link>
              <Link href="/case-studies" className="block rounded-lg px-3 py-2 text-sm text-foreground/80 hover:bg-secondary hover:text-foreground">Case Studies</Link>
              <Link href="/about" className="block rounded-lg px-3 py-2 text-sm text-foreground/80 hover:bg-secondary hover:text-foreground">About</Link>
            </div>
            <div className="pt-4">
              <Link
                href="/contact"
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-medium text-primary-foreground"
              >
                Talk to an Engineer <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}
