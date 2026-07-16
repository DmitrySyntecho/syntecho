import Link from 'next/link';
import type { Metadata } from 'next';
import { ArrowRight } from 'lucide-react';
import { CityServiceHero } from '@/components/city/city-service-hero';

export const metadata: Metadata = {
  alternates: {
    canonical: '/it-consulting/cleveland',
  },
  robots: {
    index: false,
    follow: false,
    googleBot: {
      index: false,
      follow: false,
    },
  },
  title: 'IT Consulting Company in Cleveland | Syntecho',
  description:
    'Syntecho provides IT consulting services for Cleveland businesses planning architecture, modernization, and delivery strategy.',
  keywords: 'IT consulting Cleveland, technology consulting Cleveland, software architecture consulting Cleveland',
  openGraph: {
    title: 'IT Consulting Company in Cleveland | Syntecho',
    description:
      'Syntecho provides IT consulting services for Cleveland businesses planning architecture, modernization, and delivery strategy.',
    type: 'website',
    url: 'https://www.syntecho.com/it-consulting/cleveland',
  },
};

export default function ITConsultingClevelandPage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-background via-background/95 to-background">
      <CityServiceHero
        service="IT Consulting"
        serviceSlug="it-consulting"
        city="Cleveland"
        citySlug="cleveland"
        state="Ohio"
        region="Cleveland and the Northeast Ohio region"
        description="Syntecho provides IT consulting services for businesses in Cleveland and across the Northeast Ohio region. We help teams make better technical decisions around architecture, vendor selection, modernization, and software delivery planning."
        bullets={[
          'Architecture reviews and delivery planning for product teams',
          'Modernization roadmaps for legacy systems and inherited platforms',
          'Vendor and platform selection based on business fit, not hype',
          'Technical due diligence, risk assessment, and execution guidance',
        ]}
      />
      <section className="px-4 py-24">
        <div className="mx-auto max-w-4xl">
          <div className="prose prose-invert mb-12 max-w-none space-y-8">
            <section>
              <h2 className="mb-4 mt-8 text-3xl font-bold">IT Consulting Services for Cleveland Businesses</h2>
              <p className="mb-4 leading-relaxed text-foreground/70">
                Cleveland teams often face technical decisions with real operational and financial consequences: whether
                to modernize or replace a system, how to structure a platform for reliability, or how to recover
                delivery on a project that has started drifting. Syntecho provides senior-level IT consulting to help
                teams make those decisions with clearer tradeoffs and stronger execution plans.
              </p>
              <p className="mb-4 leading-relaxed text-foreground/70">
                Our consulting work typically covers software architecture, platform strategy, delivery planning, vendor
                evaluation, and inherited system assessment for product and operational teams that need grounded
                technical guidance.
              </p>
            </section>

            <section>
              <h2 className="mb-4 mt-8 text-3xl font-bold">Why Cleveland Businesses Choose Syntecho</h2>
              <ul className="list-disc space-y-2 pl-6 text-foreground/70">
                <li>
                  <strong>Senior Technical Perspective:</strong> We provide guidance from engineers who also lead
                  delivery, not only from strategy decks.
                </li>
                <li>
                  <strong>Operational Context:</strong> Recommendations account for roadmap pressure, team constraints,
                  and system realities.
                </li>
                <li>
                  <strong>Practical Modernization Advice:</strong> We identify what should change now, what can wait,
                  and what would create unnecessary churn.
                </li>
                <li>
                  <strong>Execution Alignment:</strong> Consulting outputs are structured so your team can actually act
                  on them.
                </li>
                <li>
                  <strong>Independent Judgment:</strong> We recommend what fits your business, not what locks you into a
                  stack or vendor.
                </li>
              </ul>
            </section>

            <section>
              <h2 className="mb-4 mt-8 text-3xl font-bold">Where We Help Cleveland Teams</h2>
              <ul className="list-disc space-y-3 pl-6 text-foreground/70">
                <li>
                  <strong>Manufacturing and Operations:</strong> Architecture reviews, workflow modernization,
                  integration planning, and delivery guidance around plant and back-office systems.
                </li>
                <li>
                  <strong>Healthcare and Health-Tech:</strong> Platform roadmaps, technical debt prioritization, vendor
                  assessment, and build-versus-buy decisions tied to workflow and compliance needs.
                </li>
                <li>
                  <strong>Legacy or Stalled Projects:</strong> Codebase and delivery audits that identify recovery
                  paths, staffing gaps, and the fastest route back to predictable execution.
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
                  <p className="text-sm text-foreground/60">Senior-led engineering for Cleveland companies</p>
                </Link>
                <Link
                  href="/web-development/cleveland/"
                  className="rounded-lg border border-border p-4 transition-colors hover:border-primary/50"
                >
                  <h3 className="mb-1 font-bold">Web Development</h3>
                  <p className="text-sm text-foreground/60">Web platforms and workflow tools</p>
                </Link>
                <Link
                  href="/mobile-app-development/cleveland/"
                  className="rounded-lg border border-border p-4 transition-colors hover:border-primary/50"
                >
                  <h3 className="mb-1 font-bold">Mobile App Development</h3>
                  <p className="text-sm text-foreground/60">Customer and internal mobile product delivery</p>
                </Link>
                <Link
                  href="/ai-software-development/cleveland/"
                  className="rounded-lg border border-border p-4 transition-colors hover:border-primary/50"
                >
                  <h3 className="mb-1 font-bold">AI Software Development</h3>
                  <p className="text-sm text-foreground/60">AI strategy and applied implementation support</p>
                </Link>
                <Link
                  href="/enterprise-software-development/cleveland/"
                  className="rounded-lg border border-border p-4 transition-colors hover:border-primary/50"
                >
                  <h3 className="mb-1 font-bold">Enterprise Software Development</h3>
                  <p className="text-sm text-foreground/60">Modernization and business-critical systems</p>
                </Link>
                <Link
                  href="/saas-development/cleveland/"
                  className="rounded-lg border border-border p-4 transition-colors hover:border-primary/50"
                >
                  <h3 className="mb-1 font-bold">SaaS Development</h3>
                  <p className="text-sm text-foreground/60">Roadmap and architecture support for SaaS products</p>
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
            <Link href="/it-consulting" className="rounded border-2 border-primary px-6 py-3 font-bold text-primary">
              View All IT Consulting Services
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
