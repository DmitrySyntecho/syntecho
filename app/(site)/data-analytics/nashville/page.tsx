import Link from 'next/link';
import type { Metadata } from 'next';
import { ArrowRight } from 'lucide-react';
import { CityServiceHero } from '@/components/city/city-service-hero';

export const metadata: Metadata = {
  alternates: {
    canonical: '/data-analytics/nashville',
  },
  title: 'Data Analytics Services Company in Nashville | Syntecho',
  description:
    "Transform your data into strategic insights with Syntecho's analytics services. Serving businesses across Nashville, we help you make informed decisions.",
  keywords:
    'data analytics Nashville, business intelligence Tennessee, data engineering Nashville, software development Nashville',
  openGraph: {
    title: 'Data Analytics Company in Nashville | Syntecho',
    description:
      'Syntecho provides data analytics in Nashville, TN. Serving healthcare IT, music tech, and logistics businesses. Get a free consultation.',
    type: 'website',
    url: 'https://syntecho.com/data-analytics/nashville/',
  },
};

export default function DataAnalyticsNashvillePage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-background via-background/95 to-background">
      <CityServiceHero
        service="Data Analytics"
        serviceSlug="data-analytics"
        city="Nashville"
        citySlug="nashville"
        state="Tennessee"
        region="Middle Tennessee"
        h1="Data Analytics Services for Actionable Business Intelligence in Nashville, TN"
        description="Syntecho provides data analytics services for businesses in Nashville and throughout Middle Tennessee. We partner with local companies to build scalable, results-driven technology solutions."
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
              <h2 className="text-3xl font-bold mt-8 mb-4">Data Analytics Services for Nashville Businesses</h2>
              <p className="text-foreground/70 leading-relaxed mb-4">
                Nashville's leading industries sit on top of some of the most valuable data in the country — patient
                outcomes and clinical performance data, music streaming and rights data, freight movement and carrier
                performance data. Yet many organizations struggle to turn that data into decisions because the
                underlying infrastructure is fragmented, inconsistent, or inaccessible to the people who need it.
                Syntecho builds the data pipelines, warehouses, and analytics platforms that change that — giving
                Nashville organizations a clear, reliable, real-time view of what's happening in their business.
              </p>
              <p className="text-foreground/70 leading-relaxed mb-4">
                We work across the full data stack from engineering through visualization, using tools including dbt,
                Snowflake, Apache Spark, Tableau, and custom analytics applications designed for the specific reporting
                needs of each client and industry.
              </p>
            </section>

            <section>
              <h2 className="text-3xl font-bold mt-8 mb-4">Why Nashville Businesses Choose Syntecho</h2>
              <ul className="list-disc pl-6 space-y-2 text-foreground/70">
                <li>
                  <strong>Industry Expertise:</strong> Deep experience designing analytics systems for the complex,
                  sensitive data environments of healthcare IT, music tech, and logistics businesses in Nashville.
                </li>
                <li>
                  <strong>Custom Solutions:</strong> Data platforms built around your specific data sources, reporting
                  requirements, and the business questions your leadership actually needs answered.
                </li>
                <li>
                  <strong>Proven Track Record:</strong> Successful delivery of data analytics systems that Nashville
                  organizations rely on for daily operational and strategic decision-making.
                </li>
                <li>
                  <strong>Full Ownership:</strong> All pipelines, data models, and dashboards are fully owned by you —
                  run and extended independently without ongoing vendor dependency.
                </li>
                <li>
                  <strong>Dedicated Support:</strong> Ongoing data engineering support, pipeline maintenance, and
                  analytics optimization available post-implementation.
                </li>
              </ul>
            </section>

            <section>
              <h2 className="text-3xl font-bold mt-8 mb-4">Industries We Serve in Nashville</h2>
              <ul className="list-disc pl-6 space-y-3 text-foreground/70">
                <li>
                  <strong>Healthcare IT:</strong> Healthcare technology companies and health systems in Nashville
                  building analytics infrastructure for quality reporting, population health metrics, value-based care
                  performance tracking, and HEDIS measure calculations across large patient populations.
                </li>
                <li>
                  <strong>Music Tech:</strong> Music technology platforms and rights organizations developing analytics
                  systems for streaming performance tracking, royalty audit trails, catalog revenue attribution, and
                  market intelligence that help Nashville's music industry professionals understand where value is being
                  created and captured.
                </li>
                <li>
                  <strong>Logistics:</strong> Transportation and supply chain companies across Middle Tennessee
                  implementing operational analytics for on-time performance, carrier scorecards, freight cost analysis,
                  and demand forecasting that reduce costs and improve service levels across complex distribution
                  networks.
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
                  href="/cloud-migration/nashville/"
                  className="p-4 rounded-lg border border-border hover:border-primary/50 transition-colors"
                >
                  <h3 className="font-bold mb-1">Cloud Migration</h3>
                  <p className="text-sm text-foreground/60">Secure cloud adoption for Nashville enterprises</p>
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
                    Yes. Syntecho provides data analytics services to businesses throughout Nashville and Middle
                    Tennessee. We work with organizations at every stage of data maturity — from establishing
                    foundational pipelines to optimizing mature analytics platforms.
                  </p>
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-2">How do I get started?</h3>
                  <p className="text-foreground/70">
                    Schedule a free consultation using the button below. We'll review your data sources, key reporting
                    needs, and current tooling, then propose a data strategy that starts delivering insight quickly for
                    your Nashville business.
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
