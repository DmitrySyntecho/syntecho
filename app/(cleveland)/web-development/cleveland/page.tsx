import Link from 'next/link';
import type { Metadata } from 'next';
import { ArrowRight } from 'lucide-react';
import { CityServiceHero } from '@/components/city/city-service-hero';

export const metadata: Metadata = {
  alternates: {
    canonical: '/web-development/cleveland',
  },
  robots: {
    index: false,
    follow: false,
    googleBot: {
      index: false,
      follow: false,
    },
  },
  title: 'Web Development Company in Cleveland | Syntecho',
  description:
    'Syntecho provides web development services for Cleveland businesses building manufacturing, healthcare, B2B, and internal web platforms.',
  keywords: 'web development Cleveland, custom web application development Cleveland, web development company Cleveland',
  openGraph: {
    title: 'Web Development Company in Cleveland | Syntecho',
    description:
      'Syntecho provides web development services for Cleveland businesses building manufacturing, healthcare, B2B, and internal web platforms.',
    type: 'website',
    url: 'https://www.syntecho.com/web-development/cleveland',
  },
};

export default function WebDevelopmentClevelandPage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-background via-background/95 to-background">
      <CityServiceHero
        service="Web Development"
        serviceSlug="web-development"
        city="Cleveland"
        citySlug="cleveland"
        state="Ohio"
        region="Cleveland and the Northeast Ohio region"
        description="Syntecho provides web development services for businesses in Cleveland and across the Northeast Ohio region. We build custom web platforms for manufacturing, healthcare, B2B, and operational teams that need reliable delivery and long-term maintainability."
        bullets={[
          'Custom web apps with React, Next.js, and modern backend stacks',
          'Operational platforms built for real production workloads',
          'Secure portals, dashboards, and workflow software for complex teams',
          'API integrations across ERP, CRM, data, and internal operations',
        ]}
      />
      <section className="px-4 py-24">
        <div className="mx-auto max-w-4xl">
          <div className="prose prose-invert mb-12 max-w-none space-y-8">
            <section>
              <h2 className="mb-4 mt-8 text-3xl font-bold">Web Development Services for Cleveland Businesses</h2>
              <p className="mb-4 leading-relaxed text-foreground/70">
                Cleveland companies often need web platforms that connect operational workflows, reporting,
                customer-facing experiences, and internal systems across multiple departments. Syntecho builds custom
                web applications that help manufacturing teams manage operational visibility, healthcare organizations
                support workflow software, and B2B businesses coordinate data-heavy operations with a stable technical
                foundation.
              </p>
              <p className="mb-4 leading-relaxed text-foreground/70">
                We build with React, Next.js, Node.js, and modern cloud infrastructure, focusing on performance,
                maintainability, and delivery that stays predictable after the first release.
              </p>
            </section>

            <section>
              <h2 className="mb-4 mt-8 text-3xl font-bold">Why Cleveland Businesses Choose Syntecho</h2>
              <ul className="list-disc space-y-2 pl-6 text-foreground/70">
                <li>
                  <strong>Senior Delivery Team:</strong> Senior engineers stay involved from discovery through launch.
                </li>
                <li>
                  <strong>Reliability in Production:</strong> We design for real operating conditions, not only demos.
                </li>
                <li>
                  <strong>Integration Depth:</strong> New software is planned alongside ERP, data, and internal systems.
                </li>
                <li>
                  <strong>Scalable Foundations:</strong> Architecture is built for production growth and operational
                  resilience.
                </li>
                <li>
                  <strong>Full Ownership:</strong> You own the code, infrastructure, and implementation outcomes.
                </li>
              </ul>
            </section>

            <section>
              <h2 className="mb-4 mt-8 text-3xl font-bold">Industries We Serve in Cleveland</h2>
              <ul className="list-disc space-y-3 pl-6 text-foreground/70">
                <li>
                  <strong>Manufacturing and Industrial Operations:</strong> Internal portals, planning workflows,
                  reporting tools, equipment visibility, and operational software that aligns with real production
                  environments.
                </li>
                <li>
                  <strong>Healthcare and Health-Tech:</strong> Workflow platforms, internal dashboards, secure portals,
                  and integration-heavy systems that need stable performance and clear access control.
                </li>
                <li>
                  <strong>B2B and Operations Teams:</strong> Customer dashboards, scheduling tools, approvals, and
                  system integrations where reliable data flow matters.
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
                  <p className="text-sm text-foreground/60">Product and platform engineering for Cleveland teams</p>
                </Link>
                <Link
                  href="/mobile-app-development/cleveland/"
                  className="rounded-lg border border-border p-4 transition-colors hover:border-primary/50"
                >
                  <h3 className="mb-1 font-bold">Mobile App Development</h3>
                  <p className="text-sm text-foreground/60">iOS and Android products for Cleveland businesses</p>
                </Link>
                <Link
                  href="/ai-software-development/cleveland/"
                  className="rounded-lg border border-border p-4 transition-colors hover:border-primary/50"
                >
                  <h3 className="mb-1 font-bold">AI Software Development</h3>
                  <p className="text-sm text-foreground/60">Applied AI and automation for product and ops teams</p>
                </Link>
                <Link
                  href="/it-consulting/cleveland/"
                  className="rounded-lg border border-border p-4 transition-colors hover:border-primary/50"
                >
                  <h3 className="mb-1 font-bold">IT Consulting</h3>
                  <p className="text-sm text-foreground/60">Architecture and technology strategy support</p>
                </Link>
                <Link
                  href="/enterprise-software-development/cleveland/"
                  className="rounded-lg border border-border p-4 transition-colors hover:border-primary/50"
                >
                  <h3 className="mb-1 font-bold">Enterprise Software Development</h3>
                  <p className="text-sm text-foreground/60">Complex business systems and integrations</p>
                </Link>
                <Link
                  href="/saas-development/cleveland/"
                  className="rounded-lg border border-border p-4 transition-colors hover:border-primary/50"
                >
                  <h3 className="mb-1 font-bold">SaaS Development</h3>
                  <p className="text-sm text-foreground/60">MVP to scale product delivery for SaaS teams</p>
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
            <Link href="/web-development" className="rounded border-2 border-primary px-6 py-3 font-bold text-primary">
              View All Web Development Services
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
