import Link from 'next/link';
import type { Metadata } from 'next';
import { ArrowRight } from 'lucide-react';
import { CityServiceHero } from '@/components/city/city-service-hero';

export const metadata: Metadata = {
  alternates: {
    canonical: '/ai-software-development/new-york',
  },
  title: 'AI Software Development Company in New York | Syntecho',
  description:
    'Syntecho provides AI software development services for New York businesses building automation, data workflows, and AI-powered product features.',
  keywords: 'ai software development New York, AI automation NYC, generative AI development New York',
  openGraph: {
    title: 'AI Software Development Company in New York | Syntecho',
    description:
      'Syntecho provides AI software development services for New York businesses building automation, data workflows, and AI-powered product features.',
    type: 'website',
    url: 'https://www.syntecho.com/ai-software-development/new-york',
  },
};

export default function AISoftwareDevelopmentNewYorkPage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-background via-background/95 to-background">
      <CityServiceHero
        service="AI Software Development"
        serviceSlug="ai-software-development"
        city="New York"
        citySlug="new-york"
        state="New York"
        region="New York City and the Tri-State area"
        description="Syntecho provides AI software development services for businesses in New York City and across the Tri-State area. We build applied AI systems that improve product workflows, reduce manual operations, and support real business use cases beyond demos."
        bullets={[
          'AI features integrated into your existing product and workflow stack',
          'Document extraction, copilots, summarization, and process automation',
          'LLM and data workflows designed for reliability and observability',
          'Senior-led implementation with production constraints in mind',
        ]}
      />
      <section className="px-4 py-24">
        <div className="mx-auto max-w-4xl">
          <div className="prose prose-invert mb-12 max-w-none space-y-8">
            <section>
              <h2 className="mb-4 mt-8 text-3xl font-bold">AI Software Development Services for New York Businesses</h2>
              <p className="mb-4 leading-relaxed text-foreground/70">
                Many New York teams are under pressure to apply AI in ways that actually improve delivery,
                decision-making, and customer experience. Syntecho builds AI software that connects to your operational
                systems, data sources, and product surfaces so the result is useful in production rather than isolated
                in a prototype.
              </p>
              <p className="mb-4 leading-relaxed text-foreground/70">
                We support generative AI features, document processing, workflow automation, decision support, and
                data-assisted product experiences where reliability, security, and maintainability are part of the build
                from day one.
              </p>
            </section>

            <section>
              <h2 className="mb-4 mt-8 text-3xl font-bold">Why New York Businesses Choose Syntecho</h2>
              <ul className="list-disc space-y-2 pl-6 text-foreground/70">
                <li>
                  <strong>Applied AI Delivery:</strong> We focus on workflows and product outcomes, not trend-driven
                  features without operational value.
                </li>
                <li>
                  <strong>Strong Product Integration:</strong> AI work is connected to your systems, data, permissions,
                  and delivery roadmap.
                </li>
                <li>
                  <strong>Senior Engineering Involvement:</strong> Architecture, evaluation, and implementation remain
                  hands-on.
                </li>
                <li>
                  <strong>Production Readiness:</strong> Observability, fallback logic, review loops, and cost controls
                  are part of the solution.
                </li>
                <li>
                  <strong>Clear Ownership:</strong> We help define the use case, ship it, and improve it after launch.
                </li>
              </ul>
            </section>

            <section>
              <h2 className="mb-4 mt-8 text-3xl font-bold">Industries We Serve in New York</h2>
              <ul className="list-disc space-y-3 pl-6 text-foreground/70">
                <li>
                  <strong>Fintech:</strong> AI-assisted reviews, document extraction, anomaly detection support,
                  internal research tools, and structured workflow automation.
                </li>
                <li>
                  <strong>Media and Content Operations:</strong> Summarization, tagging, workflow support, content
                  operations tooling, and advertising-related data workflows.
                </li>
                <li>
                  <strong>SaaS and Professional Services:</strong> Copilots, support automation, internal search,
                  reporting assistants, and intelligent product features tied to day-to-day operations.
                </li>
              </ul>
            </section>

            <section>
              <h2 className="mb-4 mt-8 text-3xl font-bold">Other Services in New York</h2>
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <Link
                  href="/new-york"
                  className="rounded-lg border border-border p-4 transition-colors hover:border-primary/50"
                >
                  <h3 className="mb-1 font-bold">Custom Software Development</h3>
                  <p className="text-sm text-foreground/60">Senior-led software delivery for NYC companies</p>
                </Link>
                <Link
                  href="/web-development/new-york/"
                  className="rounded-lg border border-border p-4 transition-colors hover:border-primary/50"
                >
                  <h3 className="mb-1 font-bold">Web Development</h3>
                  <p className="text-sm text-foreground/60">Web products and internal platforms</p>
                </Link>
                <Link
                  href="/mobile-app-development/new-york/"
                  className="rounded-lg border border-border p-4 transition-colors hover:border-primary/50"
                >
                  <h3 className="mb-1 font-bold">Mobile App Development</h3>
                  <p className="text-sm text-foreground/60">Mobile experiences connected to your core systems</p>
                </Link>
                <Link
                  href="/enterprise-software-development/new-york/"
                  className="rounded-lg border border-border p-4 transition-colors hover:border-primary/50"
                >
                  <h3 className="mb-1 font-bold">Enterprise Software Development</h3>
                  <p className="text-sm text-foreground/60">Workflow systems and enterprise integrations</p>
                </Link>
                <Link
                  href="/it-consulting/new-york/"
                  className="rounded-lg border border-border p-4 transition-colors hover:border-primary/50"
                >
                  <h3 className="mb-1 font-bold">IT Consulting</h3>
                  <p className="text-sm text-foreground/60">Technical strategy for AI and platform initiatives</p>
                </Link>
                <Link
                  href="/saas-development/new-york/"
                  className="rounded-lg border border-border p-4 transition-colors hover:border-primary/50"
                >
                  <h3 className="mb-1 font-bold">SaaS Development</h3>
                  <p className="text-sm text-foreground/60">Product engineering for AI-enabled SaaS platforms</p>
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
              href="/ai-software-development"
              className="rounded border-2 border-primary px-6 py-3 font-bold text-primary"
            >
              View All AI Software Development Services
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
