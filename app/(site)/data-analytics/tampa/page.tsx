import Link from 'next/link';
import type { Metadata } from 'next';
import { ArrowRight } from 'lucide-react';
import { CityServiceHero } from '@/components/city/city-service-hero';

export const metadata: Metadata = {
  alternates: {
    canonical: '/data-analytics/tampa',
  },
  title: 'Data Analytics Services Company in Tampa | Syntecho',
  description:
    "Transform your data into strategic insights with Syntecho's analytics services. Serving businesses across Tampa, we help you make informed decisions.",
  keywords: 'data analytics Tampa, data analytics FL, software development Tampa',
  openGraph: {
    title: 'Data Analytics Company in Tampa | Syntecho',
    description:
      'Syntecho provides data analytics in Tampa, FL. Serving finance, cybersecurity, and logistics businesses. Get a free consultation.',
    type: 'website',
    url: 'https://syntecho.com/data-analytics/tampa/',
  },
};

export default function DataAnalyticsTampaPage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-background via-background/95 to-background">
      <CityServiceHero
        service="Data Analytics"
        serviceSlug="data-analytics"
        city="Tampa"
        citySlug="tampa"
        state="Florida"
        region="the Tampa Bay Area"
        h1="Data Analytics Services for Actionable Business Intelligence in Tampa, FL"
        description="Syntecho provides data analytics services for businesses in Tampa and throughout the Tampa Bay Area. We partner with local companies to build scalable, results-driven technology solutions."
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
              <h2 className="text-3xl font-bold mt-8 mb-4">Data Analytics Services for Tampa Businesses</h2>
              <p className="text-foreground/70 leading-relaxed mb-4">
                Tampa is home to growing companies across finance, cybersecurity, and logistics. Syntecho specializes in
                data analytics solutions that give these businesses the intelligence they need to compete — from risk
                exposure dashboards and portfolio analytics for financial firms, to security event analysis and threat
                trend reporting for cybersecurity companies, to shipment performance analytics and carrier scorecard
                platforms for logistics operators.
              </p>
              <p className="text-foreground/70 leading-relaxed mb-4">
                We build custom data pipelines, cloud data warehouses, and BI dashboards that integrate with your
                existing systems and deliver real-time insights to the people who need them.
              </p>
            </section>

            <section>
              <h2 className="text-3xl font-bold mt-8 mb-4">Why Tampa Businesses Choose Syntecho</h2>
              <ul className="list-disc pl-6 space-y-2 text-foreground/70">
                <li>
                  <strong>Industry Expertise:</strong> Deep experience serving finance, cybersecurity, and logistics
                  businesses in Tampa and the surrounding area.
                </li>
                <li>
                  <strong>Custom Solutions:</strong> We build data analytics solutions engineered specifically for your
                  business needs.
                </li>
                <li>
                  <strong>Proven Track Record:</strong> Trusted by businesses across the Tampa Bay area to deliver
                  scalable technology.
                </li>
                <li>
                  <strong>Full Ownership:</strong> You own all code and intellectual property. No vendor lock-in.
                </li>
                <li>
                  <strong>Dedicated Support:</strong> Ongoing support and partnership throughout your project and
                  beyond.
                </li>
              </ul>
            </section>

            <section>
              <h2 className="text-3xl font-bold mt-8 mb-4">Industries We Serve in Tampa</h2>
              <ul className="list-disc pl-6 space-y-3 text-foreground/70">
                <li>
                  <strong>Finance:</strong> Banks, asset managers, and fintech companies using data analytics to monitor
                  portfolio risk, detect anomalies in transaction data, generate regulatory reports, and deliver
                  personalized financial insights to clients at scale.
                </li>
                <li>
                  <strong>Cybersecurity:</strong> Security firms and MSSPs leveraging data analytics to aggregate and
                  correlate security events across client environments, identify emerging threat patterns, measure
                  security program effectiveness, and deliver actionable reporting to executive stakeholders.
                </li>
                <li>
                  <strong>Logistics:</strong> Freight and supply chain companies applying data analytics to measure
                  on-time delivery performance, identify bottlenecks across their network, optimize carrier selection,
                  and forecast capacity needs based on historical shipment data.
                </li>
              </ul>
            </section>

            <section>
              <h2 className="text-3xl font-bold mt-8 mb-4">Other Services in Tampa</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Link
                  href="/tampa"
                  className="p-4 rounded-lg border border-border hover:border-primary/50 transition-colors"
                >
                  <h3 className="font-bold mb-1">Custom Software Development</h3>
                  <p className="text-sm text-foreground/60">Custom software for Tampa businesses</p>
                </Link>
                <Link
                  href="/ai-software-development/tampa/"
                  className="p-4 rounded-lg border border-border hover:border-primary/50 transition-colors"
                >
                  <h3 className="font-bold mb-1">AI Software Development</h3>
                  <p className="text-sm text-foreground/60">AI-powered solutions for Tampa businesses</p>
                </Link>
                <Link
                  href="/enterprise-software-development/tampa/"
                  className="p-4 rounded-lg border border-border hover:border-primary/50 transition-colors"
                >
                  <h3 className="font-bold mb-1">Enterprise Software Development</h3>
                  <p className="text-sm text-foreground/60">Enterprise solutions for Tampa businesses</p>
                </Link>
                <Link
                  href="/cloud-migration/tampa/"
                  className="p-4 rounded-lg border border-border hover:border-primary/50 transition-colors"
                >
                  <h3 className="font-bold mb-1">Cloud Migration</h3>
                  <p className="text-sm text-foreground/60">Secure cloud adoption for Tampa Bay</p>
                </Link>
                <Link
                  href="/it-consulting/tampa/"
                  className="p-4 rounded-lg border border-border hover:border-primary/50 transition-colors"
                >
                  <h3 className="font-bold mb-1">IT Consulting</h3>
                  <p className="text-sm text-foreground/60">Strategic IT guidance for growing businesses</p>
                </Link>
                <Link
                  href="/it-security-services/tampa/"
                  className="p-4 rounded-lg border border-border hover:border-primary/50 transition-colors"
                >
                  <h3 className="font-bold mb-1">IT Security Services</h3>
                  <p className="text-sm text-foreground/60">Cybersecurity for Tampa businesses</p>
                </Link>
              </div>
            </section>

            <section>
              <h2 className="text-3xl font-bold mt-8 mb-4">Frequently Asked Questions</h2>
              <div className="space-y-6">
                <div>
                  <h3 className="font-bold text-lg mb-2">Do you serve businesses in Tampa?</h3>
                  <p className="text-foreground/70">
                    Yes. Syntecho provides data analytics services to businesses throughout Tampa and the surrounding
                    area. We offer flexible remote and on-site engagement models.
                  </p>
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-2">How do I get started?</h3>
                  <p className="text-foreground/70">
                    Schedule a free consultation using the button below. We'll discuss your project requirements and
                    provide a detailed proposal.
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
