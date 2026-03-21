import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight } from 'lucide-react'

const footerLinks = {
  Solutions: [
    { name: 'Sales Systems', href: '/solutions/sales-systems' },
    { name: 'Operations Systems', href: '/solutions/operations-systems' },
    { name: 'Finance Systems', href: '/solutions/finance-systems' },
    { name: 'AI Automation Systems', href: '/solutions/ai-automation-systems' },
    { name: 'Internal Tools', href: '/solutions/internal-tools' },
  ],
  Platforms: [
    { name: 'All Platforms', href: '/platforms' },
    { name: 'Odoo', href: '/integrations/odoo-integration-services' },
    { name: 'NetSuite', href: '/integrations/netsuite-integration-services' },
    { name: 'Salesforce', href: '/integrations/salesforce-integration-services' },
    { name: 'HubSpot', href: '/integrations/hubspot-integration-services' },
  ],
  Services: [
    { name: 'Services Menu', href: '/services-menu' },
    { name: 'Business Systems Engineering', href: '/services/business-systems-engineering' },
    { name: 'Custom Software Development Services', href: '/services/custom-software-development-services' },
    { name: 'Custom Application Development', href: '/services/custom-application-development' },
    { name: 'Software Development Consulting', href: '/services/software-development-consulting' },
    { name: 'Portal Development Services', href: '/services/portal-development-services' },
    { name: 'API Integration Services', href: '/services/api-integration-services' },
    { name: 'Odoo Consulting', href: '/services/odoo-consulting' },
    { name: 'AI Automation Services', href: '/services/ai-automation-services' },
  ],
  'AI Automation': [
    { name: 'AI Overview', href: '/ai-automation/overview' },
    { name: 'AI Integration', href: '/ai-automation/integration' },
    { name: 'AI Workflow Automation', href: '/ai-automation/workflows' },
    { name: 'AI Agents for Operations', href: '/ai-automation/ai-agents' },
    { name: 'AI Reporting & Insights', href: '/ai-automation/reporting-insights' },
    { name: 'AI Security & Governance', href: '/ai-automation/security-governance' },
  ],
  Industries: [
    { name: 'Professional Services', href: '/industries/professional-services-software-development' },
    { name: 'Marketing Agencies', href: '/industries/marketing-agencies-software-development' },
    { name: 'Healthcare', href: '/industries/healthcare-software-development' },
    { name: 'Finance & Lending', href: '/industries/finance-lending-operations-software' },
    { name: 'Construction & Trades', href: '/industries/construction-trades-software' },
    { name: 'Events & Operations', href: '/industries/events-operations-software' },
  ],
  Company: [
    { name: 'For Consulting Firms', href: '/for-consulting-firms' },
    { name: 'About Us', href: '/about' },
    { name: 'How We Work', href: '/how-we-work' },
    { name: 'Security & Compliance', href: '/security' },
    { name: 'Contact', href: '/contact' },
    { name: 'Resources', href: '/resources' },
    { name: 'Work', href: '/work' },
  ],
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
