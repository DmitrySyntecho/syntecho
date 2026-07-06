import Link from 'next/link'
import type { Metadata } from 'next'
import { ArrowRight } from 'lucide-react'
import { CityServiceHero } from '@/components/city/city-service-hero'

export const metadata: Metadata = {
  alternates: {
    canonical: '/web-development/chicago/',
  },
  title: 'Web Development Company in Chicago | Syntecho',
  description:
    'Syntecho provides web development services for Chicago businesses building manufacturing, logistics, insurance, and internal web platforms.',
  keywords:
    'web development Chicago, custom web application development Chicago, web development company Chicago',
  openGraph: {
    title: 'Web Development Company in Chicago | Syntecho',
    description:
      'Syntecho provides web development services for Chicago businesses building manufacturing, logistics, insurance, and internal web platforms.',
    type: 'website',
    url: 'https://www.syntecho.com/web-development/chicago',
  },
}

export default function WebDevelopmentChicagoPage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-background via-background/95 to-background">
      <CityServiceHero
        service="Web Development"
        serviceSlug="web-development"
        city="Chicago"
        citySlug="chicago"
        state="Illinois"
        region="Chicago and the broader Midwest"
        description="Syntecho provides web development services for businesses in Chicago and across the Midwest. We build custom web platforms for manufacturing, logistics, insurance, and B2B operations teams that need reliable delivery and room to scale."
        bullets={[
          'Custom web apps with React, Next.js, and modern backend stacks',
          'Operational platforms built for launch and future scale',
          'Secure portals, dashboards, and workflow software for complex teams',
          'API integrations across ERP, CRM, data, and internal operations',
        ]}
      />
      <section className="px-4 py-24">
        <div className="mx-auto max-w-4xl">
          <div className="prose prose-invert mb-12 max-w-none space-y-8">
            <section>
              <h2 className="mb-4 mt-8 text-3xl font-bold">Web Development Services for Chicago Businesses</h2>
              <p className="mb-4 leading-relaxed text-foreground/70">
                Chicago companies often need web platforms that connect operational workflows, reporting, and customer-facing experiences across multiple systems. Syntecho builds custom web applications that help manufacturing teams manage workflows, logistics businesses coordinate data-heavy operations, and insurance or B2B companies ship platforms with a stable technical foundation.
              </p>
              <p className="mb-4 leading-relaxed text-foreground/70">
                We build with React, Next.js, Node.js, and modern cloud infrastructure, focusing on performance, maintainability, and delivery that stays predictable after the first release.
              </p>
            </section>

            <section>
              <h2 className="mb-4 mt-8 text-3xl font-bold">Why Chicago Businesses Choose Syntecho</h2>
              <ul className="list-disc space-y-2 pl-6 text-foreground/70">
                <li><strong>Senior Delivery Team:</strong> Senior engineers stay involved from discovery through launch.</li>
                <li><strong>Operational Fit:</strong> We design around real workflows instead of forcing teams into generic tools.</li>
                <li><strong>Integration Depth:</strong> New software is planned alongside ERP, data, and internal systems.</li>
                <li><strong>Scalable Foundations:</strong> Architecture is built for production growth, not only initial demos.</li>
                <li><strong>Full Ownership:</strong> You own the code, infrastructure, and implementation outcomes.</li>
              </ul>
            </section>

            <section>
              <h2 className="mb-4 mt-8 text-3xl font-bold">Industries We Serve in Chicago</h2>
              <ul className="list-disc space-y-3 pl-6 text-foreground/70">
                <li><strong>Manufacturing:</strong> Internal portals, planning workflows, reporting tools, and connected operational software that aligns with plant and back-office processes.</li>
                <li><strong>Logistics and Supply Chain:</strong> Shipment visibility, customer dashboards, scheduling tools, approvals, and system integrations where reliable data flow matters.</li>
                <li><strong>Insurance and B2B Services:</strong> Secure portals, workflow tools, document-heavy processes, and reporting environments that support compliance and service delivery.</li>
              </ul>
            </section>

            <section>
              <h2 className="mb-4 mt-8 text-3xl font-bold">Other Services in Chicago</h2>
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <Link href="/chicago" className="rounded-lg border border-border p-4 transition-colors hover:border-primary/50">
                  <h3 className="mb-1 font-bold">Custom Software Development</h3>
                  <p className="text-sm text-foreground/60">Product and platform engineering for Chicago teams</p>
                </Link>
                <Link href="/mobile-app-development/chicago/" className="rounded-lg border border-border p-4 transition-colors hover:border-primary/50">
                  <h3 className="mb-1 font-bold">Mobile App Development</h3>
                  <p className="text-sm text-foreground/60">iOS and Android products for Chicago businesses</p>
                </Link>
                <Link href="/ai-software-development/chicago/" className="rounded-lg border border-border p-4 transition-colors hover:border-primary/50">
                  <h3 className="mb-1 font-bold">AI Software Development</h3>
                  <p className="text-sm text-foreground/60">Applied AI and automation for product and ops teams</p>
                </Link>
                <Link href="/it-consulting/chicago/" className="rounded-lg border border-border p-4 transition-colors hover:border-primary/50">
                  <h3 className="mb-1 font-bold">IT Consulting</h3>
                  <p className="text-sm text-foreground/60">Architecture and technology strategy support</p>
                </Link>
                <Link href="/enterprise-software-development/chicago/" className="rounded-lg border border-border p-4 transition-colors hover:border-primary/50">
                  <h3 className="mb-1 font-bold">Enterprise Software Development</h3>
                  <p className="text-sm text-foreground/60">Complex business systems and integrations</p>
                </Link>
                <Link href="/saas-development/chicago/" className="rounded-lg border border-border p-4 transition-colors hover:border-primary/50">
                  <h3 className="mb-1 font-bold">SaaS Development</h3>
                  <p className="text-sm text-foreground/60">MVP to scale product delivery for SaaS teams</p>
                </Link>
              </div>
            </section>
          </div>

          <div className="mt-12 flex gap-4">
            <Link href="/contact" className="flex items-center gap-2 rounded bg-primary px-6 py-3 font-bold text-primary-foreground">
              Get a Free Consultation <ArrowRight size={18} />
            </Link>
            <Link href="/web-development" className="rounded border-2 border-primary px-6 py-3 font-bold text-primary">
              View All Web Development Services
            </Link>
          </div>
        </div>
      </section>
    </main>
  )
}
