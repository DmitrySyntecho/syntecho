import Link from 'next/link';
import type { Metadata } from 'next';
import { ArrowRight } from 'lucide-react';
import { CityServiceHero } from '@/components/city/city-service-hero';

export const metadata: Metadata = {
  alternates: {
    canonical: '/mobile-app-development/cleveland',
  },
  robots: {
    index: false,
    follow: false,
    googleBot: {
      index: false,
      follow: false,
    },
  },
  title: 'Mobile App Development Company in Cleveland | Syntecho',
  description:
    'Syntecho provides mobile app development services for Cleveland businesses building manufacturing, healthcare, B2B, and enterprise mobile products.',
  keywords: 'mobile app development Cleveland, app development Cleveland, iOS Android development Cleveland',
  openGraph: {
    title: 'Mobile App Development Company in Cleveland | Syntecho',
    description:
      'Syntecho provides mobile app development services for Cleveland businesses building manufacturing, healthcare, B2B, and enterprise mobile products.',
    type: 'website',
    url: 'https://www.syntecho.com/mobile-app-development/cleveland',
  },
};

export default function MobileAppDevelopmentClevelandPage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-background via-background/95 to-background">
      <CityServiceHero
        service="Mobile App Development"
        serviceSlug="mobile-app-development"
        city="Cleveland"
        citySlug="cleveland"
        state="Ohio"
        region="Cleveland and the Northeast Ohio region"
        description="Syntecho provides mobile app development services for businesses in Cleveland and across the Northeast Ohio region. We build native and cross-platform products for teams that need polished user experience, dependable delivery, and long-term product support."
        bullets={[
          'Native iOS and Android apps for customer and internal workflows',
          'Cross-platform development with React Native and Flutter',
          'Secure mobile products for operational and field use cases',
          'Backend, API, analytics, and release pipeline support included',
        ]}
      />
      <section className="px-4 py-24">
        <div className="mx-auto max-w-4xl">
          <div className="prose prose-invert mb-12 max-w-none space-y-8">
            <section>
              <h2 className="mb-4 mt-8 text-3xl font-bold">Mobile App Development Services for Cleveland Businesses</h2>
              <p className="mb-4 leading-relaxed text-foreground/70">
                Cleveland product and operations teams often need mobile applications that connect directly to backend
                systems, customer data, field workflows, and internal approvals. Syntecho builds mobile products for
                manufacturing, healthcare, B2B, and industrial businesses that need strong UX, secure data handling, and
                reliable engineering execution.
              </p>
              <p className="mb-4 leading-relaxed text-foreground/70">
                We support both new product builds and existing app modernization, covering architecture, API
                integration, release management, analytics, and iterative feature delivery after launch.
              </p>
            </section>

            <section>
              <h2 className="mb-4 mt-8 text-3xl font-bold">Why Cleveland Businesses Choose Syntecho</h2>
              <ul className="list-disc space-y-2 pl-6 text-foreground/70">
                <li>
                  <strong>Product Delivery Focus:</strong> We align mobile decisions with the full product roadmap, not
                  only screen implementation.
                </li>
                <li>
                  <strong>Senior Engineering Oversight:</strong> Architecture, API design, and release quality remain
                  senior-led.
                </li>
                <li>
                  <strong>Security and Reliability:</strong> We design around authentication, analytics, crash
                  resilience, and production support from the start.
                </li>
                <li>
                  <strong>Full Ownership:</strong> Your team retains code, infrastructure, and release control.
                </li>
                <li>
                  <strong>Scalable Delivery:</strong> We can continue iterating as usage, feature scope, and platform
                  needs evolve.
                </li>
              </ul>
            </section>

            <section>
              <h2 className="mb-4 mt-8 text-3xl font-bold">Industries We Serve in Cleveland</h2>
              <ul className="list-disc space-y-3 pl-6 text-foreground/70">
                <li>
                  <strong>Manufacturing and Field Operations:</strong> Field workflows, equipment visibility,
                  inspections, notifications, and secure mobile experiences connected to core business systems.
                </li>
                <li>
                  <strong>Healthcare and Health-Tech:</strong> Mobile companion experiences, secure data capture,
                  approvals, and connected workflow tools for care and operations teams.
                </li>
                <li>
                  <strong>B2B and Industrial Teams:</strong> Reporting, task management, approvals, and operational
                  mobile workflows tied to internal platforms.
                </li>
              </ul>
            </section>

            <section>
              <h2 className="mb-4 mt-8 text-3xl font-bold">Other Services in Cleveland</h2>
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <Link
                  href="/cleveland"
                  className="rounded-lg border border-border p-4 transition-colors hover:border-primary/50"
                >
                  <h3 className="mb-1 font-bold">Custom Software Development</h3>
                  <p className="text-sm text-foreground/60">Custom product engineering for Cleveland companies</p>
                </Link>
                <Link
                  href="/web-development/cleveland/"
                  className="rounded-lg border border-border p-4 transition-colors hover:border-primary/50"
                >
                  <h3 className="mb-1 font-bold">Web Development</h3>
                  <p className="text-sm text-foreground/60">
                    Web platforms for manufacturing, healthcare, and operations teams
                  </p>
                </Link>
                <Link
                  href="/ai-software-development/cleveland/"
                  className="rounded-lg border border-border p-4 transition-colors hover:border-primary/50"
                >
                  <h3 className="mb-1 font-bold">AI Software Development</h3>
                  <p className="text-sm text-foreground/60">Automation and intelligent product features</p>
                </Link>
                <Link
                  href="/it-consulting/cleveland/"
                  className="rounded-lg border border-border p-4 transition-colors hover:border-primary/50"
                >
                  <h3 className="mb-1 font-bold">IT Consulting</h3>
                  <p className="text-sm text-foreground/60">Architecture and delivery strategy support</p>
                </Link>
                <Link
                  href="/enterprise-software-development/cleveland/"
                  className="rounded-lg border border-border p-4 transition-colors hover:border-primary/50"
                >
                  <h3 className="mb-1 font-bold">Enterprise Software Development</h3>
                  <p className="text-sm text-foreground/60">Mission-critical systems and integrations</p>
                </Link>
                <Link
                  href="/saas-development/cleveland/"
                  className="rounded-lg border border-border p-4 transition-colors hover:border-primary/50"
                >
                  <h3 className="mb-1 font-bold">SaaS Development</h3>
                  <p className="text-sm text-foreground/60">Subscription products from MVP through scale</p>
                </Link>
              </div>
            </section>
          </div>

          <div className="mt-12 flex gap-4">
            <Link
              href="/contact"
              className="flex items-center gap-2 rounded bg-primary px-6 py-3 font-bold text-primary-foreground"
            >
              Get a Free Consultation <ArrowRight size={18} />
            </Link>
            <Link
              href="/mobile-app-development"
              className="rounded border-2 border-primary px-6 py-3 font-bold text-primary"
            >
              View All Mobile App Development Services
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
