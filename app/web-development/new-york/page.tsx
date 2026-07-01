import Link from 'next/link'
import type { Metadata } from 'next'
import { ArrowRight } from 'lucide-react'
import { CityServiceHero } from '@/components/city/city-service-hero'

export const metadata: Metadata = {
  alternates: {
    canonical: '/web-development/new-york/',
  },
  title: 'Web Development Company in New York | Syntecho',
  description:
    'Syntecho provides web development services for New York businesses building fintech, media, SaaS, and internal web platforms.',
  keywords:
    'web development New York, web development NYC, custom web application development New York',
  openGraph: {
    title: 'Web Development Company in New York | Syntecho',
    description:
      'Syntecho provides web development services for New York businesses building fintech, media, SaaS, and internal web platforms.',
    type: 'website',
    url: 'https://www.syntecho.com/web-development/new-york',
  },
}

export default function WebDevelopmentNewYorkPage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-background via-background/95 to-background">
      <CityServiceHero
        service="Web Development"
        serviceSlug="web-development"
        city="New York"
        citySlug="new-york"
        state="New York"
        region="New York City and the Tri-State area"
        description="Syntecho provides web development services for businesses in New York City and across the Tri-State area. We build custom web platforms for fintech, media, SaaS, and professional services teams that need reliable delivery and room to scale."
        bullets={[
          'Custom web apps with React, Next.js, and modern backend stacks',
          'Product-focused architecture built for launch and future scale',
          'Secure portals, dashboards, and workflow software for regulated teams',
          'API integrations across billing, CRM, data, and internal operations',
        ]}
      />
      <section className="px-4 py-24">
        <div className="mx-auto max-w-4xl">
          <div className="prose prose-invert mb-12 max-w-none space-y-8">
            <section>
              <h2 className="mb-4 mt-8 text-3xl font-bold">Web Development Services for New York Businesses</h2>
              <p className="mb-4 leading-relaxed text-foreground/70">
                New York companies move quickly and usually operate across multiple systems, teams, and customer touchpoints. Syntecho builds custom web applications that help fintech firms manage sensitive workflows, media teams operate content and advertising platforms, and SaaS companies ship customer-facing products with a stable technical foundation.
              </p>
              <p className="mb-4 leading-relaxed text-foreground/70">
                We build with React, Next.js, Node.js, and modern cloud infrastructure, focusing on performance, maintainability, and product delivery that remains predictable after the first release.
              </p>
            </section>

            <section>
              <h2 className="mb-4 mt-8 text-3xl font-bold">Why New York Businesses Choose Syntecho</h2>
              <ul className="list-disc space-y-2 pl-6 text-foreground/70">
                <li><strong>Senior Delivery Team:</strong> Senior engineers stay involved from discovery through launch.</li>
                <li><strong>Custom Product Engineering:</strong> We design around your workflows instead of forcing your team into generic tools.</li>
                <li><strong>Scalable Foundations:</strong> Architecture is built for production growth, not just initial demos.</li>
                <li><strong>Full Ownership:</strong> You own the code, infrastructure, and implementation outcomes.</li>
                <li><strong>Direct Communication:</strong> Weekly demos and delivery visibility stay consistent throughout the project.</li>
              </ul>
            </section>

            <section>
              <h2 className="mb-4 mt-8 text-3xl font-bold">Industries We Serve in New York</h2>
              <ul className="list-disc space-y-3 pl-6 text-foreground/70">
                <li><strong>Fintech:</strong> Secure customer portals, internal operations dashboards, approval workflows, and reporting systems that align with compliance and audit requirements.</li>
                <li><strong>Media and Adtech:</strong> Publishing workflows, campaign management tools, data-heavy dashboards, and partner-facing platforms built for speed and scale.</li>
                <li><strong>SaaS:</strong> Multi-tenant web products, admin panels, onboarding flows, billing integrations, and feature delivery that supports product growth after launch.</li>
              </ul>
            </section>

            <section>
              <h2 className="mb-4 mt-8 text-3xl font-bold">Other Services in New York</h2>
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <Link href="/new-york" className="rounded-lg border border-border p-4 transition-colors hover:border-primary/50">
                  <h3 className="mb-1 font-bold">Custom Software Development</h3>
                  <p className="text-sm text-foreground/60">Product and platform engineering for New York teams</p>
                </Link>
                <Link href="/mobile-app-development/new-york/" className="rounded-lg border border-border p-4 transition-colors hover:border-primary/50">
                  <h3 className="mb-1 font-bold">Mobile App Development</h3>
                  <p className="text-sm text-foreground/60">iOS and Android products for NYC businesses</p>
                </Link>
                <Link href="/ai-software-development/new-york/" className="rounded-lg border border-border p-4 transition-colors hover:border-primary/50">
                  <h3 className="mb-1 font-bold">AI Software Development</h3>
                  <p className="text-sm text-foreground/60">Applied AI and automation for product and ops teams</p>
                </Link>
                <Link href="/it-consulting/new-york/" className="rounded-lg border border-border p-4 transition-colors hover:border-primary/50">
                  <h3 className="mb-1 font-bold">IT Consulting</h3>
                  <p className="text-sm text-foreground/60">Architecture and technology strategy support</p>
                </Link>
                <Link href="/enterprise-software-development/new-york/" className="rounded-lg border border-border p-4 transition-colors hover:border-primary/50">
                  <h3 className="mb-1 font-bold">Enterprise Software Development</h3>
                  <p className="text-sm text-foreground/60">Complex business systems and integrations</p>
                </Link>
                <Link href="/saas-development/new-york/" className="rounded-lg border border-border p-4 transition-colors hover:border-primary/50">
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
