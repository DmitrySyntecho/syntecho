import Link from 'next/link';
import Image from 'next/image';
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

const COLS = ['Services', 'Industries', 'Resources', 'Company', 'Locations'] as const

export function SiteFooter({ contactContent = defaultFooterContactContent }: SiteFooterProps) {
  return (
    <footer className="rd">
      <section className="rd-paper border-t py-20 md:py-24" style={{ borderColor: 'var(--rd-line)' }}>
        <div className="rd-container grid items-start gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <div className="flex flex-col gap-5">
            <span className="rd-kicker">
              <span className="rd-shard" aria-hidden="true" />
              {contactContent.eyebrow}
            </span>
            <h2 className="rd-h2">{contactContent.title}</h2>
            <p className="rd-lead max-w-md" style={{ color: 'var(--rd-text-2)' }}>
              {contactContent.description}
            </p>
            <div className="mt-2 flex flex-col gap-3">
              {contactContent.phoneDisplay && contactContent.phoneHref && (
                <a href={contactContent.phoneHref} suppressHydrationWarning className="group flex items-center gap-3 text-[16px] font-medium" style={{ color: 'var(--rd-text)' }}>
                  <span className="grid h-10 w-10 flex-none place-items-center rounded-[12px] bg-white" style={{ boxShadow: '0 0 0 1px var(--rd-line) inset', color: 'var(--rd-accent)' }}>
                    <Phone className="h-4 w-4" />
                  </span>
                  <span suppressHydrationWarning className="transition-colors group-hover:text-[color:var(--rd-accent)]">
                    {contactContent.phoneDisplay}
                  </span>
                </a>
              )}
              {contactContent.addressHref && contactContent.addressLines?.length ? (
                <a href={contactContent.addressHref} target="_blank" rel="noopener noreferrer" className="group flex items-start gap-3 text-[15px]" style={{ color: 'var(--rd-text-2)' }}>
                  <span className="grid h-10 w-10 flex-none place-items-center rounded-[12px] bg-white" style={{ boxShadow: '0 0 0 1px var(--rd-line) inset', color: 'var(--rd-accent)' }}>
                    <MapPin className="h-4 w-4" />
                  </span>
                  <span className="pt-1 transition-colors group-hover:text-[color:var(--rd-text)]">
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
      </section>

      <section className="rd-white">
        <div className="rd-container py-16 md:py-20">
          <div className="grid gap-12 md:grid-cols-3 lg:grid-cols-[1.3fr_repeat(5,1fr)] lg:gap-8">
            <div className="flex flex-col gap-5 md:col-span-3 lg:col-span-1">
              <Link href="/" aria-label="Syntecho home" className="inline-flex">
                <Image src="/images/syntecho-logo.svg" alt="Syntecho, software development company" width={162} height={65} className="h-12 w-auto" />
              </Link>
              <p className="max-w-[300px] text-[15px] leading-relaxed" style={{ color: 'var(--rd-text-2)' }}>
                We build custom software, automation systems, and AI-driven infrastructure for growing businesses.
              </p>
              <Link href="/contact" className="rd-btn rd-btn-primary rd-btn-sm self-start">
                Get a quote <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            {COLS.map((col) => (
              <nav key={col} aria-label={col} className="flex flex-col gap-4">
                <span className="font-mono text-[13px]" style={{ color: 'var(--rd-text-3)' }}>
                  {col}
                </span>
                <ul className="flex flex-col gap-2.5">
                  {footerColumns[col].map((link) => (
                    <li key={link.href}>
                      <Link href={link.href} className="text-[14px] leading-snug transition-colors hover:text-[color:var(--rd-accent)]" style={{ color: 'var(--rd-text)' }}>
                        {link.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>

          <div className="mt-16 grid gap-6 border-t pt-10 lg:grid-cols-[1.4fr_1fr] lg:gap-16" style={{ borderColor: 'var(--rd-line)' }}>
            <div className="flex flex-col gap-2">
              <span className="text-[15px] font-medium" style={{ color: 'var(--rd-text)' }}>
                Leading Software Development Company in the USA
              </span>
              <p className="max-w-[720px] text-[14px] leading-relaxed" style={{ color: 'var(--rd-text-2)' }}>
                Syntecho is a full-cycle software development company specializing in custom software development, AI software development, web development, mobile app development, IT consulting, and enterprise solutions for businesses across the United States.
              </p>
            </div>
            <div className="flex flex-col gap-2 text-[14px] lg:items-end lg:text-right" style={{ color: 'var(--rd-text-2)' }}>
              {contactContent.phoneDisplay && contactContent.phoneHref && (
                <a href={contactContent.phoneHref} suppressHydrationWarning className="transition-colors hover:text-[color:var(--rd-accent)]">
                  <span suppressHydrationWarning>{contactContent.phoneDisplay}</span>
                </a>
              )}
              {contactContent.addressLines?.length ? <span>{contactContent.addressLines.join(', ')}</span> : null}
              <a href="https://www.designrush.com/agency/software-development/us" target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-[color:var(--rd-accent)]">
                Designrush verified
              </a>
            </div>
          </div>

          <div className="mt-10 flex flex-col justify-between gap-4 border-t pt-8 text-[13px] sm:flex-row sm:items-center" style={{ borderColor: 'var(--rd-line)', color: 'var(--rd-text-3)' }}>
            <p>&copy; {new Date().getFullYear()} Syntecho. All rights reserved. Serving clients across the United States.</p>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
              {[
                ['Privacy Policy', '/privacy-policy'],
                ['Terms of Service', '/terms-of-service'],
                ['Sitemap', '/sitemap-page'],
                ['Style Guide', '/styleguide'],
              ].map(([label, href]) => (
                <Link key={href} href={href} className="transition-colors hover:text-[color:var(--rd-accent)]">
                  {label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </footer>
  );
}
