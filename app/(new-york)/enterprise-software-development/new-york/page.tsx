import Link from 'next/link';
import type { Metadata } from 'next';
import { ArrowRight } from 'lucide-react';
import { CityServiceHero } from '@/components/city/city-service-hero';

export const metadata: Metadata = {
  alternates: {
    canonical: '/enterprise-software-development/new-york',
  },
  title: 'Enterprise Software Development Company in New York | Syntecho',
  description:
    'Syntecho provides enterprise software development services for New York businesses modernizing systems, workflows, and integrations.',
  keywords: 'enterprise software development New York, enterprise app development NYC, legacy modernization New York',
  openGraph: {
    title: 'Enterprise Software Development Company in New York | Syntecho',
    description:
      'Syntecho provides enterprise software development services for New York businesses modernizing systems, workflows, and integrations.',
    type: 'website',
    url: 'https://www.syntecho.com/enterprise-software-development/new-york',
  },
};

export default function EnterpriseSoftwareDevelopmentNewYorkPage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-background via-background/95 to-background">
      <CityServiceHero
        service="Enterprise Software Development"
        serviceSlug="enterprise-software-development"
        city="New York"
        citySlug="new-york"
        state="New York"
        region="New York City and the Tri-State area"
        description="Syntecho provides enterprise software development services for businesses in New York City and across the Tri-State area. We build and modernize business-critical systems where integration depth, scale, security, and delivery ownership all matter."
        bullets={[
          'Legacy modernization and API-first enterprise integrations',
          'Role-based access, audit trails, and enterprise-grade controls',
          'Workflow platforms and internal systems built for scale',
          'Senior-led architecture and implementation from scope to launch',
        ]}
      />
      <section className="px-4 py-24">
        <div className="mx-auto max-w-4xl">
          <div className="prose prose-invert mb-12 max-w-none space-y-8">
            <section>
              <h2 className="mb-4 mt-8 text-3xl font-bold">
                Enterprise Software Development Services for New York Businesses
              </h2>
              <p className="mb-4 leading-relaxed text-foreground/70">
                Enterprise teams in New York often operate with a mix of legacy systems, manual processes, and
                disconnected vendor platforms. Syntecho builds enterprise software that unifies those workflows,
                replaces fragile dependencies, and gives operations, finance, and leadership teams better visibility
                across the business.
              </p>
              <p className="mb-4 leading-relaxed text-foreground/70">
                We support internal platforms, workflow systems, reporting environments, and enterprise integrations
                that need stronger architecture and more consistent delivery than off-the-shelf tools can provide.
              </p>
            </section>

            <section>
              <h2 className="mb-4 mt-8 text-3xl font-bold">Why New York Businesses Choose Syntecho</h2>
              <ul className="list-disc space-y-2 pl-6 text-foreground/70">
                <li>
                  <strong>Mission-Critical Focus:</strong> We design for uptime, maintainability, and operational
                  continuity.
                </li>
                <li>
                  <strong>Senior Engineering Leadership:</strong> Architecture and delivery stay with experienced
                  engineers throughout the project.
                </li>
                <li>
                  <strong>Integration Depth:</strong> We connect enterprise systems across data, finance, operations,
                  and customer workflows.
                </li>
                <li>
                  <strong>Modernization Discipline:</strong> We can stabilize and improve existing systems without
                  forcing unnecessary rewrites.
                </li>
                <li>
                  <strong>Ownership and Transparency:</strong> Delivery milestones, risks, and tradeoffs stay visible.
                </li>
              </ul>
            </section>

            <section>
              <h2 className="mb-4 mt-8 text-3xl font-bold">Industries We Serve in New York</h2>
              <ul className="list-disc space-y-3 pl-6 text-foreground/70">
                <li>
                  <strong>Finance:</strong> Internal operations systems, compliance workflows, reporting platforms, and
                  integrations that help reduce manual overhead in regulated environments.
                </li>
                <li>
                  <strong>Media and Adtech:</strong> Rights, inventory, publishing, advertising operations, and
                  analytics workflows where multiple systems need to stay synchronized.
                </li>
                <li>
                  <strong>Professional Services and Multi-Entity Businesses:</strong> Delivery, billing, project
                  operations, and reporting environments tailored to complex internal processes.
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
                  <p className="text-sm text-foreground/60">Senior-led software delivery for New York teams</p>
                </Link>
                <Link
                  href="/web-development/new-york/"
                  className="rounded-lg border border-border p-4 transition-colors hover:border-primary/50"
                >
                  <h3 className="mb-1 font-bold">Web Development</h3>
                  <p className="text-sm text-foreground/60">Web platforms and business applications</p>
                </Link>
                <Link
                  href="/mobile-app-development/new-york/"
                  className="rounded-lg border border-border p-4 transition-colors hover:border-primary/50"
                >
                  <h3 className="mb-1 font-bold">Mobile App Development</h3>
                  <p className="text-sm text-foreground/60">Mobile workflows and customer-facing apps</p>
                </Link>
                <Link
                  href="/ai-software-development/new-york/"
                  className="rounded-lg border border-border p-4 transition-colors hover:border-primary/50"
                >
                  <h3 className="mb-1 font-bold">AI Software Development</h3>
                  <p className="text-sm text-foreground/60">AI-assisted operations and workflow automation</p>
                </Link>
                <Link
                  href="/it-consulting/new-york/"
                  className="rounded-lg border border-border p-4 transition-colors hover:border-primary/50"
                >
                  <h3 className="mb-1 font-bold">IT Consulting</h3>
                  <p className="text-sm text-foreground/60">Technology strategy, audits, and roadmaps</p>
                </Link>
                <Link
                  href="/saas-development/new-york/"
                  className="rounded-lg border border-border p-4 transition-colors hover:border-primary/50"
                >
                  <h3 className="mb-1 font-bold">SaaS Development</h3>
                  <p className="text-sm text-foreground/60">Cloud product engineering for growth-stage teams</p>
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
              href="/enterprise-software-development"
              className="rounded border-2 border-primary px-6 py-3 font-bold text-primary"
            >
              View All Enterprise Software Development Services
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
