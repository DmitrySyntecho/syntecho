import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight } from 'lucide-react'

const footerColumns = {
  Services: [
    { name: 'Custom Software Development', href: '/services/custom-software-development-services' },
    { name: 'AI Automation Services', href: '/services/ai-automation-services' },
    { name: 'AI Agent Development', href: '/services/ai-agent-development' },
    { name: 'AI Integration Services', href: '/services/ai-integration-services' },
    { name: 'ERP Consulting Services', href: '/services/erp-consulting-services' },
    { name: 'ERP Implementation Services', href: '/services/erp-implementation-services' },
    { name: 'API Integration Services', href: '/services/api-integration-services' },
    { name: 'Odoo Integration Services', href: '/services/odoo-integration-services' },
  ],
  Solutions: [
    { name: 'Sales Automation System', href: '/solutions/sales-automation-system' },
    { name: 'Operations Management System', href: '/solutions/operations-management-system' },
    { name: 'Client Portal System', href: '/solutions/client-portal-system' },
    { name: 'AI Business Automation System', href: '/solutions/ai-business-automation-system' },
    { name: 'Business Intelligence Dashboard', href: '/solutions/business-intelligence-dashboard' },
    { name: 'ERP System Implementation', href: '/solutions/erp-system-implementation' },
  ],
  Resources: [
    { name: 'Custom Software Development Cost', href: '/resources/custom-software-development-cost' },
    { name: 'AI Automation Cost Guide', href: '/resources/ai-automation-cost' },
    { name: 'ERP Implementation Cost', href: '/resources/erp-implementation-cost' },
    { name: 'What is AI Automation', href: '/resources/what-is-ai-automation' },
    { name: 'What is ERP System', href: '/resources/what-is-erp-system' },
  ],
  Company: [
    { name: 'About', href: '/about' },
    { name: 'How We Work', href: '/how-we-work' },
    { name: 'Case Studies', href: '/case-studies' },
    { name: 'Contact', href: '/contact' },
    { name: 'Security', href: '/security' },
    { name: 'Privacy Policy', href: '/privacy-policy' },
    { name: 'Terms & Conditions', href: '/terms-and-conditions' },
  ],
  Locations: [
    { name: 'West Palm Beach', href: '/locations/custom-software-development-west-palm-beach' },
    { name: 'Orlando', href: '/locations/custom-software-development-orlando' },
    { name: 'Tampa', href: '/locations/custom-software-development-tampa' },
    { name: 'Raleigh', href: '/locations/custom-software-development-raleigh' },
    { name: 'Nashville', href: '/locations/custom-software-development-nashville' },
  ],
}

const socialLinks = [
  { name: 'LinkedIn', initial: 'Li', href: '#' },
  { name: 'GitHub', initial: 'Gh', href: '#' },
  { name: 'Twitter', initial: 'X', href: '#' },
]

export function SiteFooter() {
  return (
    <footer className="border-t border-border/50 bg-background">
      {/* CTA Banner */}
      <div className="border-b border-border/50">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-6 py-12 md:flex-row">
          <div>
            <h3 className="text-xl font-bold text-foreground">Ready to streamline your business?</h3>
            <p className="mt-1 text-sm text-foreground/60">Get a free assessment or book a call with our team.</p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/assessment"
              className="rounded-xl border border-primary/50 px-5 py-2.5 text-sm font-medium text-primary transition-all hover:bg-primary/10"
            >
              Get an Assessment
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-all hover:bg-primary/90 hover:shadow-lg hover:shadow-primary/25"
            >
              Book a Call <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-6 py-16">
        {/* 6-Column Layout */}
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-6">
          {/* Column 1: Company (Brand + CTA) */}
          <div className="space-y-5 lg:col-span-1">
            <div>
              <h3 className="text-2xl font-bold text-foreground">Syntecho</h3>
              <p className="mt-1 text-xs text-foreground/60 font-medium uppercase tracking-wide">Custom Software Development Company</p>
            </div>
            <p className="text-sm leading-relaxed text-foreground/70">
              We build custom software, automation systems, and AI-driven infrastructure for growing businesses.
            </p>
            <Link
              href="/assessment"
              className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground transition-all hover:bg-primary/90"
            >
              Get Free Assessment <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          {/* Column 2: Services */}
          <div>
            <h4 className="text-sm font-semibold text-foreground mb-4">Services</h4>
            <ul className="space-y-2.5">
              {footerColumns.Services.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-foreground/60 transition-colors hover:text-primary"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Solutions */}
          <div>
            <h4 className="text-sm font-semibold text-foreground mb-4">Solutions</h4>
            <ul className="space-y-2.5">
              {footerColumns.Solutions.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-foreground/60 transition-colors hover:text-primary"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Resources */}
          <div>
            <h4 className="text-sm font-semibold text-foreground mb-4">Resources</h4>
            <ul className="space-y-2.5">
              {footerColumns.Resources.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-foreground/60 transition-colors hover:text-primary"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 5: Company */}
          <div>
            <h4 className="text-sm font-semibold text-foreground mb-4">Company</h4>
            <ul className="space-y-2.5">
              {footerColumns.Company.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-foreground/60 transition-colors hover:text-primary"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 6: Locations */}
          <div>
            <h4 className="text-sm font-semibold text-foreground mb-4">Locations</h4>
            <ul className="space-y-2.5">
              {footerColumns.Locations.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-foreground/60 transition-colors hover:text-primary"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* SEO Text Block */}
        <div className="mt-16 pt-12 border-t border-border/50">
          <p className="max-w-3xl text-sm text-foreground/70 leading-relaxed">
            <strong>Custom Software Development Services Across the United States</strong><br/><br/>
            Syntecho provides custom software development, AI automation, ERP implementation, and system integration services for businesses nationwide, with a strong presence in Florida, North Carolina, and Tennessee.
          </p>
        </div>

        {/* Contact Info */}
        <div className="mt-12 flex flex-wrap gap-8 border-t border-border/50 pt-8 text-sm text-foreground/50">
          <span>contact@syntheco.dev</span>
          <span>+1 (555) 000-0000</span>
          <span>700 S. Rosemary Ave, Suite 204, West Palm Beach, FL, US</span>
        </div>

        {/* Bottom Bar */}
        <div className="mt-8 flex flex-col items-center justify-between gap-4 border-t border-border/50 pt-8 sm:flex-row">
          <p className="text-xs text-foreground/40">
            &copy; {new Date().getFullYear()} Syntecho. All rights reserved. Serving clients across the United States.
          </p>
          <div className="flex items-center gap-3 text-xs">
            <Link href="/privacy-policy" className="text-foreground/40 transition-colors hover:text-primary">
              Privacy Policy
            </Link>
            <span className="text-foreground/20">|</span>
            <Link href="/terms-and-conditions" className="text-foreground/40 transition-colors hover:text-primary">
              Terms & Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}

const socialLinks = [
  { name: 'LinkedIn', initial: 'Li', href: '#' },
  { name: 'GitHub', initial: 'Gh', href: '#' },
  { name: 'Twitter', initial: 'X', href: '#' },
]

export function SiteFooter() {
  return (
    <footer className="border-t border-border/50" style={{ backgroundColor: 'oklch(0.11 0.025 285)' }}>
      {/* CTA Banner */}
      <div className="border-b border-border/50">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-6 py-12 md:flex-row">
          <div>
            <h3 className="text-xl font-bold text-foreground">Ready to streamline your business?</h3>
            <p className="mt-1 text-sm text-foreground/60">Get a free assessment or book a call with our team.</p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/assessment"
              className="rounded-xl border border-primary/50 px-5 py-2.5 text-sm font-medium text-primary transition-all hover:bg-primary/10"
            >
              Get an Assessment
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-all hover:bg-primary/90 hover:shadow-lg hover:shadow-primary/25"
            >
              Book a Call <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-5">
          {/* Company Info */}
          <div className="space-y-5">
            <Link href="/" className="flex items-center">
              <Image
                src="/images/syntheco-logo.png"
                alt="Syntheco"
                width={320}
                height={160}
                className="h-20 w-auto -my-4"
              />
            </Link>
            <p className="text-sm leading-relaxed text-foreground/50">
              Systems engineering company specializing in business infrastructure. We analyze, design, and implement custom systems for sales, operations, finance, and AI automation.
            </p>
            <div className="flex gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-border/50 text-xs font-semibold text-foreground/50 transition-all hover:border-primary/50 hover:text-primary"
                  aria-label={social.name}
                >
                  {social.initial}
                </a>
              ))}
            </div>
          </div>

          {/* Link Columns */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h3 className="mb-4 text-sm font-semibold text-foreground">{category}</h3>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-foreground/50 transition-colors hover:text-primary"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Contact Info */}
        <div className="mt-12 flex flex-wrap gap-8 border-t border-border/50 pt-8 text-sm text-foreground/50">
          <span>contact@syntheco.dev</span>
          <span>+1 (555) 000-0000</span>
          <span>700 S. Rosemary Ave, Suite 204, West Palm Beach, FL, US</span>
        </div>

        {/* Bottom Bar */}
        <div className="mt-8 flex flex-col items-center justify-between gap-4 border-t border-border/50 pt-8 sm:flex-row">
          <p className="text-xs text-foreground/40">
            &copy; {new Date().getFullYear()} Syntheco. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <Link href="/privacy-policy" className="text-xs text-foreground/40 transition-colors hover:text-primary">
              Privacy Policy
            </Link>
            <span className="text-foreground/20">|</span>
            <Link href="/terms-and-conditions" className="text-xs text-foreground/40 transition-colors hover:text-primary">
              Terms and Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
