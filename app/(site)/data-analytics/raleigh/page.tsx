import Link from 'next/link';
import type { Metadata } from 'next';
import { ArrowRight } from 'lucide-react';
import { CityServiceHero } from '@/components/city/city-service-hero';

export const metadata: Metadata = {
  alternates: {
    canonical: '/data-analytics/raleigh',
  },
  title: 'Data Analytics Services Company in Raleigh | Syntecho',
  description:
    "Transform your data into strategic insights with Syntecho's analytics services. Serving businesses across Raleigh, we help you make informed decisions.",
  keywords:
    'data analytics Raleigh, business intelligence North Carolina, data engineering Raleigh, software development Raleigh',
  openGraph: {
    title: 'Data Analytics Company in Raleigh | Syntecho',
    description:
      'Syntecho provides data analytics in Raleigh, NC. Serving biotech, research, and enterprise technology businesses. Get a free consultation.',
    type: 'website',
    url: 'https://syntecho.com/data-analytics/raleigh/',
  },
};

export default function DataAnalyticsRaleighPage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-background via-background/95 to-background">
      <CityServiceHero
        service="Data Analytics"
        serviceSlug="data-analytics"
        city="Raleigh"
        citySlug="raleigh"
        state="North Carolina"
        region="the Research Triangle"
        h1="Data Analytics Services for Actionable Business Intelligence in Raleigh, NC"
        description="Syntecho provides data analytics services for businesses in Raleigh and throughout the Research Triangle. We partner with local companies to build scalable, results-driven technology solutions."
        bullets={[
          'Real-time dashboards with live business metrics',
          'Predictive analytics to forecast trends and demand',
          'Custom KPI reporting for every department',
          'Data warehouse setup and ETL pipeline management',
        ]}
      />
      <section className="py-24 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="prose prose-invert max-w-none mb-12 space-y-8">
            <section>
              <h2 className="text-3xl font-bold mt-8 mb-4">Data Analytics Services for Raleigh Businesses</h2>
              <p className="text-foreground/70 leading-relaxed mb-4">
                The Research Triangle generates enormous volumes of valuable data — from genomic datasets and clinical
                trial results to SaaS product telemetry and enterprise operational data. Syntecho builds the data
                infrastructure and analytics systems that turn that raw data into competitive advantage. We design and
                implement data warehouses, ETL pipelines, business intelligence dashboards, and predictive analytics
                models that give Raleigh organizations a clear, real-time view of what's happening in their business and
                where opportunities lie.
              </p>
              <p className="text-foreground/70 leading-relaxed mb-4">
                We work across the full data stack — from data engineering and pipeline architecture through
                visualization and reporting — using modern tools including dbt, Apache Spark, Snowflake, Tableau, and
                custom-built analytics applications tailored to the specific needs of each client.
              </p>
            </section>

            <section>
              <h2 className="text-3xl font-bold mt-8 mb-4">Why Raleigh Businesses Choose Syntecho</h2>
              <ul className="list-disc pl-6 space-y-2 text-foreground/70">
                <li>
                  <strong>Industry Expertise:</strong> Deep experience working with complex, sensitive datasets in
                  biotech, research, and enterprise technology environments across the Triangle.
                </li>
                <li>
                  <strong>Custom Solutions:</strong> Data systems designed around your specific data sources, reporting
                  needs, and business questions — not generic BI templates.
                </li>
                <li>
                  <strong>Proven Track Record:</strong> Successful delivery of data analytics platforms that Raleigh
                  organizations rely on for daily decision-making.
                </li>
                <li>
                  <strong>Full Ownership:</strong> All data pipelines, models, and dashboards are yours to run and
                  extend independently without ongoing vendor dependency.
                </li>
                <li>
                  <strong>Dedicated Support:</strong> Ongoing data engineering support and analytics optimization
                  available after initial implementation.
                </li>
              </ul>
            </section>

            <section>
              <h2 className="text-3xl font-bold mt-8 mb-4">Industries We Serve in Raleigh</h2>
              <ul className="list-disc pl-6 space-y-3 text-foreground/70">
                <li>
                  <strong>Biotech:</strong> Life sciences and biotechnology companies in the Research Triangle using
                  data analytics to accelerate research findings, monitor clinical outcomes, and meet FDA reporting
                  requirements with accurate, audit-ready data systems.
                </li>
                <li>
                  <strong>Research Institutions:</strong> Universities and research organizations building analytics
                  infrastructure that enables researchers to explore large datasets, identify patterns, and publish
                  findings with confidence in data quality and reproducibility.
                </li>
                <li>
                  <strong>Enterprise Technology:</strong> SaaS companies and technology organizations in Raleigh
                  implementing product analytics, revenue intelligence, and operational dashboards that give leadership
                  real-time visibility into business performance.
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
                  href="/cloud-migration/raleigh/"
                  className="p-4 rounded-lg border border-border hover:border-primary/50 transition-colors"
                >
                  <h3 className="font-bold mb-1">Cloud Migration</h3>
                  <p className="text-sm text-foreground/60">Secure cloud adoption for Raleigh enterprises</p>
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
                    Yes. Syntecho provides data analytics services to businesses throughout Raleigh and the surrounding
                    Research Triangle area. We work with organizations at all stages of data maturity, from building
                    first pipelines to optimizing mature analytics platforms.
                  </p>
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-2">How do I get started?</h3>
                  <p className="text-foreground/70">
                    Schedule a free consultation using the button below. We'll review your data sources, analytics
                    goals, and current tooling to propose a data strategy that delivers measurable insight quickly.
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
            <Link href="/data-analytics" className="px-6 py-3 border-2 border-primary text-primary rounded font-bold">
              View All Data Analytics Services
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
