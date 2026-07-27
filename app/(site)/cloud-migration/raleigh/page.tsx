import Link from 'next/link';
import type { Metadata } from 'next';
import { ArrowRight } from 'lucide-react';
import { CityServiceHero } from '@/components/city/city-service-hero';

export const metadata: Metadata = {
  alternates: {
    canonical: '/cloud-migration/raleigh',
  },
  title: 'Cloud Migration Company in Raleigh | Syntecho',
  description:
    "Elevate your infrastructure with Syntecho's cloud migration services in Raleigh, ensuring secure and efficient transitions to AWS, Azure, and Google Cloud.",
  keywords:
    'cloud migration Raleigh, cloud adoption North Carolina, AWS migration Raleigh, software development Raleigh',
  openGraph: {
    title: 'Cloud Migration Company in Raleigh | Syntecho',
    description:
      'Syntecho is a trusted cloud migration company in Raleigh, North Carolina. We build scalable, secure software solutions for local businesses.',
    type: 'website',
    url: 'https://www.syntecho.com/cloud-migration/raleigh',
  },
};

export default function CloudMigrationRaleighPage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-background via-background/95 to-background">
      <CityServiceHero
        service="Cloud Migration"
        serviceSlug="cloud-migration"
        city="Raleigh"
        citySlug="raleigh"
        state="North Carolina"
        region="the Research Triangle"
        h1="Cloud Migration Services Company in Raleigh, NC"
        description="Syntecho provides cloud migration services for businesses in Raleigh and throughout the Research Triangle. We partner with local companies to build scalable, results-driven technology solutions."
        bullets={[
          'Zero-downtime migration with full rollback planning',
          'AWS, Azure & Google Cloud certified architecture',
          'Security hardening and compliance configuration',
          'Cost optimization and right-sizing for your workloads',
        ]}
      />
      <section className="py-24 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="prose prose-invert max-w-none mb-12 space-y-8">
            <section>
              <h2 className="text-3xl font-bold mt-8 mb-4">Cloud Migration Services for Raleigh Businesses</h2>
              <p className="text-foreground/70 leading-relaxed mb-4">
                Migrating to the cloud is one of the most impactful — and complex — technology decisions a Raleigh
                organization can make. Syntecho manages the full cloud migration lifecycle: infrastructure assessment,
                migration strategy, data migration, application refactoring, security hardening, and post-migration
                optimization. Whether you're moving from on-premise servers to AWS, Azure, or Google Cloud, or
                modernizing an existing cloud environment, our engineers handle the complexity so your team can focus on
                the work that matters.
              </p>
              <p className="text-foreground/70 leading-relaxed mb-4">
                For biotech and research organizations, we pay special attention to compliance requirements including 21
                CFR Part 11, HIPAA, and data sovereignty considerations that affect how life sciences data can be stored
                and processed in cloud environments across the Research Triangle.
              </p>
            </section>

            <section>
              <h2 className="text-3xl font-bold mt-8 mb-4">Why Raleigh Businesses Choose Syntecho</h2>
              <ul className="list-disc pl-6 space-y-2 text-foreground/70">
                <li>
                  <strong>Industry Expertise:</strong> Proven experience migrating complex, regulated environments for
                  biotech, research, and enterprise technology organizations in Raleigh.
                </li>
                <li>
                  <strong>Custom Solutions:</strong> Migration strategies designed around your specific workloads,
                  compliance constraints, and operational requirements.
                </li>
                <li>
                  <strong>Proven Track Record:</strong> A history of successful cloud migrations completed on schedule
                  without data loss or extended downtime.
                </li>
                <li>
                  <strong>Full Ownership:</strong> Your cloud infrastructure is configured under your accounts and
                  management — no dependency on Syntecho to keep your systems running.
                </li>
                <li>
                  <strong>Dedicated Support:</strong> Ongoing cloud management and optimization support available after
                  migration is complete.
                </li>
              </ul>
            </section>

            <section>
              <h2 className="text-3xl font-bold mt-8 mb-4">Industries We Serve in Raleigh</h2>
              <ul className="list-disc pl-6 space-y-3 text-foreground/70">
                <li>
                  <strong>Biotech:</strong> Life sciences and biotechnology companies in the Research Triangle migrating
                  research data, laboratory systems, and clinical applications to compliant cloud environments with full
                  audit trails and access controls.
                </li>
                <li>
                  <strong>Research Institutions:</strong> Universities and research organizations moving
                  high-performance computing workloads, large research datasets, and collaboration platforms to scalable
                  cloud infrastructure that reduces on-premise maintenance burdens.
                </li>
                <li>
                  <strong>Enterprise Technology:</strong> Technology companies in Raleigh re-platforming applications to
                  cloud-native architectures for improved scalability, reduced operational costs, and faster product
                  iteration.
                </li>
              </ul>
            </section>

            <section>
              <h2 className="text-3xl font-bold mt-8 mb-4">Other Services in Raleigh</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Link
                  href="/web-development/raleigh/"
                  className="p-4 rounded-lg border border-border hover:border-primary/50 transition-colors"
                >
                  <h3 className="font-bold mb-1">Web Development</h3>
                  <p className="text-sm text-foreground/60">Custom web solutions for Raleigh businesses</p>
                </Link>
                <Link
                  href="/ai-software-development/raleigh/"
                  className="p-4 rounded-lg border border-border hover:border-primary/50 transition-colors"
                >
                  <h3 className="font-bold mb-1">AI Software Development</h3>
                  <p className="text-sm text-foreground/60">AI-powered solutions for Research Triangle companies</p>
                </Link>
                <Link
                  href="/enterprise-software-development/raleigh/"
                  className="p-4 rounded-lg border border-border hover:border-primary/50 transition-colors"
                >
                  <h3 className="font-bold mb-1">Enterprise Software Development</h3>
                  <p className="text-sm text-foreground/60">Scalable enterprise platforms for Raleigh organizations</p>
                </Link>
                <Link
                  href="/it-consulting/raleigh/"
                  className="p-4 rounded-lg border border-border hover:border-primary/50 transition-colors"
                >
                  <h3 className="font-bold mb-1">IT Consulting</h3>
                  <p className="text-sm text-foreground/60">Strategic technology guidance for growing businesses</p>
                </Link>
                <Link
                  href="/data-analytics/raleigh/"
                  className="p-4 rounded-lg border border-border hover:border-primary/50 transition-colors"
                >
                  <h3 className="font-bold mb-1">Data Analytics</h3>
                  <p className="text-sm text-foreground/60">Business intelligence and reporting solutions</p>
                </Link>
                <Link
                  href="/it-security-services/raleigh/"
                  className="p-4 rounded-lg border border-border hover:border-primary/50 transition-colors"
                >
                  <h3 className="font-bold mb-1">IT Security Services</h3>
                  <p className="text-sm text-foreground/60">Cybersecurity solutions for Raleigh businesses</p>
                </Link>
              </div>
            </section>

            <section>
              <h2 className="text-3xl font-bold mt-8 mb-4">Frequently Asked Questions</h2>
              <div className="space-y-6">
                <div>
                  <h3 className="font-bold text-lg mb-2">Do you serve businesses in Raleigh?</h3>
                  <p className="text-foreground/70">
                    Yes. Syntecho provides cloud migration services to businesses throughout Raleigh and the Research
                    Triangle. We support migrations of all sizes, from single-application moves to full enterprise
                    re-platforming projects.
                  </p>
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-2">How do I get started?</h3>
                  <p className="text-foreground/70">
                    Schedule a free consultation using the button below. We'll assess your current infrastructure,
                    identify migration candidates, and develop a phased plan that minimizes risk and disruption.
                  </p>
                </div>
              </div>
            </section>
          </div>

          <div className="flex gap-4 mt-12">
            <Link
              href="/contact"
              className="px-6 py-3 bg-primary text-primary-foreground rounded font-bold flex items-center gap-2"
            >
              Get a Free Consultation <ArrowRight size={18} />
            </Link>
            <Link href="/cloud-migration" className="px-6 py-3 border-2 border-primary text-primary rounded font-bold">
              View All Cloud Migration Services
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
