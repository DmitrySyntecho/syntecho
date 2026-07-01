import Link from 'next/link'
import { ArrowRight, Phone, MapPin } from 'lucide-react'
import { ContactForm } from '@/components/contact-form'

const footerColumns = {
  Services: [
    { name: 'Custom Software Development', href: '/' },
    { name: 'Web Development', href: '/web-development' },
    { name: 'Mobile App Development', href: '/mobile-app-development' },
    { name: 'AI Software Development', href: '/ai-software-development' },
    { name: 'IT Services', href: '/it-services' },
    { name: 'IT Consulting', href: '/it-consulting' },
    { name: 'ERP Software Development', href: '/erp-software-development' },
    
  ],
  Industries: [
    { name: 'Healthcare Software', href: '/healthcare-software-development' },
    { name: 'Fintech Software', href: '/fintech-software-development' },
    { name: 'Logistics Software', href: '/logistics-software-development' },
    { name: 'Ecommerce Software', href: '/ecommerce-software-development' },
    { name: 'Real Estate Software', href: '/real-estate-software-development' },
    { name: 'Insurance Software', href: '/insurance-software-development' },
  ],
  Resources: [
    { name: 'Blog', href: '/resources' },
    { name: 'Tools', href: '/tools' },
    { name: 'Comparisons', href: '/comparisons' },
    { name: 'Case Studies', href: '/work' },
  ],
  Company: [
    { name: 'About', href: '/about' },
    { name: 'Careers', href: '/careers' },
    { name: 'Contact', href: '/contact' },
    { name: 'View All Locations', href: '/locations' },
    { name: 'Privacy Policy', href: '/privacy-policy' },
    { name: 'Terms of Service', href: '/terms-of-service' },
  ],
  Locations: [
    { name: 'West Palm Beach', href: '/west-palm-beach' },
    { name: 'Orlando', href: '/orlando' },
    { name: 'Tampa', href: '/tampa' },
    { name: 'Raleigh', href: '/raleigh' },
    { name: 'Nashville', href: '/nashville' },
    { name: 'New York', href: '/new-york' },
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
      {/* Footer Contact Form */}
      <div className="border-b border-border/50 bg-slate-50">
        <div className="mx-auto max-w-7xl px-6 py-16">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-20 items-start">
            <div>
              <span className="text-sm font-medium uppercase tracking-[0.2em] text-primary">Get in Touch</span>
              <h2 className="mt-3 text-2xl font-bold text-slate-900">
                Ready to start your project?
              </h2>
              <p className="mt-3 text-slate-600 max-w-md">
                Send us a message and we&apos;ll get back to you within 24 hours — no pressure, no sales pitch.
              </p>

              <div className="mt-8 space-y-4">
                <a
                  href="tel:8888078315"
                  className="flex items-center gap-3 text-sm text-slate-600 hover:text-violet-600 transition-colors"
                >
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-violet-100 text-violet-600">
                    <Phone className="h-4 w-4" />
                  </div>
                  (888) 807-8315
                </a>
                <a
                  href="https://maps.google.com/?q=700+S+Rosemary+Ave+Suite+204+West+Palm+Beach+FL+33401"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3 text-sm text-slate-600 hover:text-violet-600 transition-colors"
                >
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-violet-100 text-violet-600">
                    <MapPin className="h-4 w-4" />
                  </div>
                  <span>
                    700 S. Rosemary Ave, Suite 204<br />
                    West Palm Beach, FL, US
                  </span>
                </a>
              </div>
            </div>

            <ContactForm variant="compact" />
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
              href="/contact"
              className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground transition-all hover:bg-primary/90"
            >
              Get a Quote <ArrowRight className="h-4 w-4" />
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

          {/* Column 3: Industries */}
          <div>
            <h4 className="text-sm font-semibold text-foreground mb-4">Industries</h4>
            <ul className="space-y-2.5">
              {footerColumns.Industries.map((link) => (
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
            <strong>Leading Software Development Company in the USA</strong><br/><br/>
            Syntecho is a full-cycle software development company specializing in custom software development, AI software development, web development, mobile app development, IT consulting, and enterprise solutions for businesses across the United States.
          </p>
        </div>

        {/* Contact Info */}
        <div className="mt-12 flex flex-wrap gap-8 border-t border-border/50 pt-8 text-sm text-foreground/50">
          <a href="tel:8888078315" className="hover:text-primary transition-colors">(888) 807-8315</a>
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
            <Link href="/terms-of-service" className="text-foreground/40 transition-colors hover:text-primary">
              Terms of Service
            </Link>
            <span className="text-foreground/20">|</span>
            <Link href="/sitemap-page" className="text-foreground/40 transition-colors hover:text-primary">
              Sitemap
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
