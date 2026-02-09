import Link from 'next/link'
import { Code2 } from 'lucide-react'

const quickLinks = {
  Services: [
    { name: 'Custom Software', href: '/services/custom-software-development' },
    { name: 'CRM Integration', href: '/services/crm-integration' },
    { name: 'Call Tracking', href: '/services/call-tracking-attribution' },
    { name: 'Payments & Accounting', href: '/services/payments-accounting' },
    { name: 'API Integrations', href: '/services/api-integrations' },
    { name: 'Performance & Security', href: '/services/cloud-performance-security' },
  ],
  Solutions: [
    { name: 'Lead-to-Cash Systems', href: '/solutions#lead-to-cash' },
    { name: 'Customer Portals', href: '/solutions#customer-portals' },
    { name: 'Internal Tools', href: '/solutions#internal-tools' },
    { name: 'Data Sync', href: '/solutions#data-sync' },
    { name: 'High-Traffic Websites', href: '/solutions#high-traffic' },
  ],
  Company: [
    { name: 'About Us', href: '/about' },
    { name: 'Case Studies', href: '/case-studies' },
    { name: 'Technologies', href: '/technologies' },
    { name: 'Contact', href: '/contact' },
    { name: 'Privacy Policy', href: '/privacy' },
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
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          {/* Company Info */}
          <div className="space-y-5">
            <Link href="/" className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/20 ring-1 ring-primary/30">
                <Code2 className="h-5 w-5 text-primary" />
              </div>
              <span className="text-xl font-bold tracking-tight text-foreground">Vectris</span>
            </Link>
            <p className="text-sm leading-relaxed text-muted-foreground">
              Full-cycle software development company specializing in custom web apps,
              CRM integrations, API automation, and high-performance systems.
            </p>
            <div className="flex gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-border/50 text-xs font-semibold text-muted-foreground transition-all hover:border-primary/50 hover:text-primary"
                  aria-label={social.name}
                >
                  {social.initial}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          {Object.entries(quickLinks).map(([category, links]) => (
            <div key={category}>
              <h3 className="mb-4 text-sm font-semibold text-foreground">{category}</h3>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-muted-foreground transition-colors hover:text-primary"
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
        <div className="mt-12 flex flex-wrap gap-8 border-t border-border/50 pt-8 text-sm text-muted-foreground">
          <span>contact@vectris.dev</span>
          <span>+1 (555) 000-0000</span>
          <span>United States</span>
        </div>

        {/* Bottom Bar */}
        <div className="mt-8 flex flex-col items-center justify-between gap-4 border-t border-border/50 pt-8 sm:flex-row">
          <p className="text-xs text-muted-foreground">
            &copy; {new Date().getFullYear()} Vectris. All rights reserved.
          </p>
          <Link href="/privacy" className="text-xs text-muted-foreground transition-colors hover:text-primary">
            Privacy Policy
          </Link>
        </div>
      </div>
    </footer>
  )
}
