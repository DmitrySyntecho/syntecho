import Link from 'next/link';
import type { Metadata } from 'next';
import { ArrowRight } from 'lucide-react';
import { CityServiceHero } from '@/components/city/city-service-hero';

export const metadata: Metadata = {
  alternates: {
    canonical: '/cloud-migration/nashville',
  },
  title: 'Cloud Migration Company in Nashville | Syntecho',
  description:
    "Elevate your infrastructure with Syntecho's cloud migration services in Nashville, ensuring secure and efficient transitions to AWS, Azure, and Google Cloud.",
  keywords:
    'cloud migration Nashville, cloud adoption Tennessee, AWS migration Nashville, software development Nashville',
  openGraph: {
    title: 'Cloud Migration Company in Nashville | Syntecho',
    description:
      'Syntecho is a trusted cloud migration company in Nashville, Tennessee. We build scalable, secure software solutions for local businesses.',
    type: 'website',
    url: 'https://www.syntecho.com/cloud-migration/nashville',
  },
};

export default function CloudMigrationNashvillePage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-background via-background/95 to-background">
      <CityServiceHero
        service="Cloud Migration"
        serviceSlug="cloud-migration"
        city="Nashville"
        citySlug="nashville"
        state="Tennessee"
        region="Middle Tennessee"
        h1="Cloud Migration Services Company in Nashville, TN"
        description="Syntecho provides cloud migration services for businesses in Nashville and throughout Middle Tennessee. We partner with local companies to build scalable, results-driven technology solutions."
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
              <h2 className="text-3xl font-bold mt-8 mb-4">Cloud Migration Services for Nashville Businesses</h2>
              <p className="text-foreground/70 leading-relaxed mb-4">
                Nashville organizations are increasingly recognizing that on-premise infrastructure limits their ability
                to scale, innovate, and compete. Syntecho manages the end-to-end cloud migration process — from
                infrastructure assessment and cloud readiness evaluation through workload migration, application
                modernization, security configuration, and post-migration performance optimization. Whether you're
                moving to AWS, Azure, or Google Cloud, or modernizing an existing cloud environment, we execute with the
                precision that Nashville's regulated and fast-moving industries require.
              </p>
              <p className="text-foreground/70 leading-relaxed mb-4">
                Healthcare organizations receive special attention to HIPAA Business Associate Agreements, data
                residency requirements, and audit logging configurations that regulated cloud environments require.
                Music and logistics organizations benefit from elastic scaling architectures that reduce infrastructure
                costs during off-peak periods while handling demand spikes without performance degradation.
              </p>
            </section>

            <section>
              <h2 className="text-3xl font-bold mt-8 mb-4">Why Nashville Businesses Choose Syntecho</h2>
              <ul className="list-disc pl-6 space-y-2 text-foreground/70">
                <li>
                  <strong>Industry Expertise:</strong> Proven experience migrating complex, regulated workloads for
                  healthcare IT, music tech, and logistics organizations across Nashville.
                </li>
                <li>
                  <strong>Custom Solutions:</strong> Migration strategies designed around your specific workloads,
                  compliance requirements, and zero-downtime operational constraints.
                </li>
                <li>
                  <strong>Proven Track Record:</strong> A history of successful cloud migrations completed on time with
                  minimal disruption and measurable cost savings.
                </li>
                <li>
                  <strong>Full Ownership:</strong> Your cloud infrastructure is built under your accounts and governance
                  — no dependency on Syntecho to keep systems running after migration.
                </li>
                <li>
                  <strong>Dedicated Support:</strong> Post-migration cloud management, cost optimization, and ongoing
                  engineering support available as needed.
                </li>
              </ul>
            </section>

            <section>
              <h2 className="text-3xl font-bold mt-8 mb-4">Industries We Serve in Nashville</h2>
              <ul className="list-disc pl-6 space-y-3 text-foreground/70">
                <li>
                  <strong>Healthcare IT:</strong> Healthcare technology companies and health systems in Nashville
                  migrating patient data, clinical applications, and healthcare workloads to HIPAA-compliant cloud
                  environments with full audit trails, role-based access controls, and disaster recovery configurations.
                </li>
                <li>
                  <strong>Music Tech:</strong> Music technology platforms and entertainment companies moving catalog
                  data, streaming infrastructure, and rights management systems to cloud architectures that can handle
                  global scale and fluctuating demand patterns from Nashville's worldwide audience.
                </li>
                <li>
                  <strong>Logistics:</strong> Transportation and supply chain organizations across Middle Tennessee
                  migrating dispatch systems, tracking platforms, and integration hubs to cloud environments that
                  provide the uptime, performance, and geographic redundancy freight operations require.
                </li>
              </ul>
            </section>

            <section>
              <h2 className="text-3xl font-bold mt-8 mb-4">Other Services in Nashville</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Link
                  href="/web-development/nashville/"
                  className="p-4 rounded-lg border border-border hover:border-primary/50 transition-colors"
                >
                  <h3 className="font-bold mb-1">Web Development</h3>
                  <p className="text-sm text-foreground/60">Custom web solutions for Nashville businesses</p>
                </Link>
                <Link
                  href="/ai-software-development/nashville/"
                  className="p-4 rounded-lg border border-border hover:border-primary/50 transition-colors"
                >
                  <h3 className="font-bold mb-1">AI Software Development</h3>
                  <p className="text-sm text-foreground/60">AI-powered solutions for Music City companies</p>
                </Link>
                <Link
                  href="/enterprise-software-development/nashville/"
                  className="p-4 rounded-lg border border-border hover:border-primary/50 transition-colors"
                >
                  <h3 className="font-bold mb-1">Enterprise Software Development</h3>
                  <p className="text-sm text-foreground/60">
                    Scalable enterprise platforms for Nashville organizations
                  </p>
                </Link>
                <Link
                  href="/it-consulting/nashville/"
                  className="p-4 rounded-lg border border-border hover:border-primary/50 transition-colors"
                >
                  <h3 className="font-bold mb-1">IT Consulting</h3>
                  <p className="text-sm text-foreground/60">Strategic technology guidance for growing businesses</p>
                </Link>
                <Link
                  href="/data-analytics/nashville/"
                  className="p-4 rounded-lg border border-border hover:border-primary/50 transition-colors"
                >
                  <h3 className="font-bold mb-1">Data Analytics</h3>
                  <p className="text-sm text-foreground/60">Business intelligence and reporting solutions</p>
                </Link>
                <Link
                  href="/it-security-services/nashville/"
                  className="p-4 rounded-lg border border-border hover:border-primary/50 transition-colors"
                >
                  <h3 className="font-bold mb-1">IT Security Services</h3>
                  <p className="text-sm text-foreground/60">Cybersecurity solutions for Nashville businesses</p>
                </Link>
              </div>
            </section>

            <section>
              <h2 className="text-3xl font-bold mt-8 mb-4">Frequently Asked Questions</h2>
              <div className="space-y-6">
                <div>
                  <h3 className="font-bold text-lg mb-2">Do you serve businesses in Nashville?</h3>
                  <p className="text-foreground/70">
                    Yes. Syntecho provides cloud migration services to businesses throughout Nashville and Middle
                    Tennessee. We handle migrations of all sizes and complexity levels, from single-application moves to
                    full enterprise infrastructure re-platforming.
                  </p>
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-2">How do I get started?</h3>
                  <p className="text-foreground/70">
                    Schedule a free consultation using the button below. We'll assess your current infrastructure,
                    identify the best migration approach, and build a phased plan that minimizes risk while maximizing
                    the benefits of cloud adoption for your Nashville business.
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
