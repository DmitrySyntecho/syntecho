import Link from 'next/link';
import { ArrowRight, Phone, MapPin } from 'lucide-react';
import { ContactForm } from '@/components/contact-form';
import { PHONE_DISPLAY, PHONE_TEL } from '@/lib/contact';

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
    { name: 'Team', href: '/team' },
    { name: 'Careers', href: '/careers' },
    { name: 'Contact', href: '/contact' },
    { name: 'View All Locations', href: '/locations' },
    { name: 'Privacy Policy', href: '/privacy-policy' },
    { name: 'Terms of Service', href: '/terms-of-service' },
  ],
  Locations: [
    { name: 'West Palm Beach', href: '/west-palm-beach' },
    { name: 'Cleveland', href: '/cleveland' },
    { name: 'Dallas', href: '/dallas' },
    { name: 'Orlando', href: '/orlando' },
    { name: 'Tampa', href: '/tampa' },
    { name: 'Raleigh', href: '/raleigh' },
    { name: 'Nashville', href: '/nashville' },
    { name: 'Houston', href: '/houston' },
    { name: 'Chicago', href: '/chicago' },
    { name: 'New York', href: '/new-york' },
  ],
};

export interface FooterContactContent {
  eyebrow: string;
  title: string;
  description: string;
  phoneDisplay?: string;
  phoneHref?: string;
  addressHref?: string;
  addressLines?: string[];
}

export const defaultFooterContactContent: FooterContactContent = {
  eyebrow: 'Get in Touch',
  title: 'Ready to start your project?',
  description: "Send us a message and we'll get back to you within 24 hours — no pressure, no sales pitch.",
  phoneDisplay: PHONE_DISPLAY,
  phoneHref: PHONE_TEL,
  addressHref: 'https://maps.google.com/?q=700+S+Rosemary+Ave+Suite+204+West+Palm+Beach+FL+33401',
  addressLines: ['700 S. Rosemary Ave, Suite 204', 'West Palm Beach, FL, US'],
};

export const newYorkFooterContactContent: FooterContactContent = {
  eyebrow: 'Get in Touch',
  title: 'Build Your Product With an Experienced New York Software Team',
  description:
    'Tell us what you are building. Senior engineers will help define the scope for a web, mobile, or SaaS product before we prepare a proposal.',
  phoneDisplay: PHONE_DISPLAY,
  phoneHref: PHONE_TEL,
};

export const chicagoFooterContactContent: FooterContactContent = {
  eyebrow: 'Get in Touch',
  title: 'Build Your Product With an Experienced Chicago Software Team',
  description:
    'Tell us what you are building. Senior engineers will help define the scope for a web, mobile, or enterprise product before we prepare a proposal.',
  phoneDisplay: PHONE_DISPLAY,
  phoneHref: PHONE_TEL,
};

export const houstonFooterContactContent: FooterContactContent = {
  eyebrow: 'Get in Touch',
  title: 'Build Your Product With an Experienced Houston Software Team',
  description:
    'Tell us what you are building. Senior engineers will help define the scope for a web, mobile, or platform product before we prepare a proposal.',
  phoneDisplay: PHONE_DISPLAY,
  phoneHref: PHONE_TEL,
};

export const clevelandFooterContactContent: FooterContactContent = {
  eyebrow: 'Get in Touch',
  title: 'Build Your Product With a Cleveland Software Team That Stays Involved',
  description:
    'Tell us what you are building. Senior engineers will help define the scope for a web, mobile, or platform product before we prepare a proposal.',
  phoneDisplay: PHONE_DISPLAY,
  phoneHref: PHONE_TEL,
};

export const dallasFooterContactContent: FooterContactContent = {
  eyebrow: 'Get in Touch',
  title: 'Build Your Product With a Dallas Software Team That Owns Delivery',
  description:
    'Tell us what you are building. Senior engineers who remain accountable for delivery will help define the scope for a web, mobile, or enterprise product before we prepare a proposal.',
  phoneDisplay: PHONE_DISPLAY,
  phoneHref: PHONE_TEL,
};

interface SiteFooterProps {
  contactContent?: FooterContactContent;
}

export function SiteFooter({ contactContent = defaultFooterContactContent }: SiteFooterProps) {
  return (
    <footer className="border-t border-border/50 bg-background">
      <div className="border-b border-border/50 bg-secondary/30">
        <div className="mx-auto max-w-7xl px-6 py-16">
          <div className="grid items-start gap-12 lg:grid-cols-2 lg:gap-20">
            <div>
              <span className="text-sm font-medium uppercase tracking-[0.2em] text-primary">
                {contactContent.eyebrow}
              </span>
              <h2 className="mt-3 text-2xl font-bold text-foreground">{contactContent.title}</h2>
              <p className="mt-3 max-w-md text-muted-foreground">{contactContent.description}</p>

              <div className="mt-8 space-y-4">
                {contactContent.phoneDisplay && contactContent.phoneHref && (
                  <a
                    href={contactContent.phoneHref}
                    suppressHydrationWarning
                    className="flex items-center gap-3 text-sm text-foreground/70 transition-colors hover:text-primary"
                  >
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                      <Phone className="h-4 w-4" />
                    </div>
                    <span suppressHydrationWarning>{contactContent.phoneDisplay}</span>
                  </a>
                )}
                {contactContent.addressHref && contactContent.addressLines?.length ? (
                  <a
                    href={contactContent.addressHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-start gap-3 text-sm text-foreground/70 transition-colors hover:text-primary"
                  >
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                      <MapPin className="h-4 w-4" />
                    </div>
                    <span>
                      {contactContent.addressLines.map((line) => (
                        <span key={line} className="block">
                          {line}
                        </span>
                      ))}
                    </span>
                  </a>
                ) : null}
              </div>
            </div>

            <ContactForm variant="compact" />
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-6">
          <div className="space-y-5 lg:col-span-1">
            <div>
              <h3 className="text-2xl font-bold text-foreground">Syntecho</h3>
              <p className="mt-1 text-xs font-medium uppercase tracking-wide text-foreground/60">
                Custom Software Development Company
              </p>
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

          <div>
            <h4 className="mb-4 text-sm font-semibold text-foreground">Services</h4>
            <ul className="space-y-2.5">
              {footerColumns.Services.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-foreground/60 transition-colors hover:text-primary">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-4 text-sm font-semibold text-foreground">Industries</h4>
            <ul className="space-y-2.5">
              {footerColumns.Industries.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-foreground/60 transition-colors hover:text-primary">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-4 text-sm font-semibold text-foreground">Resources</h4>
            <ul className="space-y-2.5">
              {footerColumns.Resources.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-foreground/60 transition-colors hover:text-primary">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-4 text-sm font-semibold text-foreground">Company</h4>
            <ul className="space-y-2.5">
              {footerColumns.Company.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-foreground/60 transition-colors hover:text-primary">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-4 text-sm font-semibold text-foreground">Locations</h4>
            <ul className="space-y-2.5">
              {footerColumns.Locations.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-foreground/60 transition-colors hover:text-primary">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-16 border-t border-border/50 pt-12">
          <p className="max-w-3xl text-sm leading-relaxed text-foreground/70">
            <strong>Leading Software Development Company in the USA</strong>
            <br />
            <br />
            Syntecho is a full-cycle software development company specializing in custom software development, AI
            software development, web development, mobile app development, IT consulting, and enterprise solutions for
            businesses across the United States.
          </p>
        </div>

        <div className="mt-5">
          <a
            href="https://www.designrush.com/agency/software-development/us"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-medium text-foreground/60 transition-colors hover:text-primary"
          >
            Designrush verified
          </a>
        </div>

        {(contactContent.phoneDisplay && contactContent.phoneHref) || contactContent.addressLines?.length ? (
          <div className="mt-12 flex flex-wrap gap-8 border-t border-border/50 pt-8 text-sm text-foreground/50">
            {contactContent.phoneDisplay && contactContent.phoneHref && (
              <a
                href={contactContent.phoneHref}
                suppressHydrationWarning
                className="transition-colors hover:text-primary"
              >
                <span suppressHydrationWarning>{contactContent.phoneDisplay}</span>
              </a>
            )}
            {contactContent.addressLines?.length && <span>{contactContent.addressLines.join(', ')}</span>}
          </div>
        ) : null}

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
            <span className="text-foreground/20">|</span>
            <Link href="/styleguide" className="text-foreground/40 transition-colors hover:text-primary">
              Style Guide
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
