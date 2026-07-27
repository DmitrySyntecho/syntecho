import Link from 'next/link';
import type { Metadata } from 'next';
import { ArrowRight } from 'lucide-react';
import { CityServiceHero } from '@/components/city/city-service-hero';

export const metadata: Metadata = {
  alternates: {
    canonical: '/enterprise-software-development/tampa',
  },
  title: 'Enterprise Software Development Company in Tampa | Syntecho',
  description:
    'Transform your business with Syntecho, the premier enterprise software development company in Tampa, specializing in custom software solutions.',
  keywords: 'enterprise software development Tampa, enterprise software development FL, software development Tampa',
  openGraph: {
    title: 'Enterprise Software Development Company in Tampa | Syntecho',
    description:
      'Syntecho provides enterprise software development in Tampa, FL. Serving finance, cybersecurity, and logistics businesses. Get a free consultation.',
    type: 'website',
    url: 'https://syntecho.com/enterprise-software-development/tampa/',
  },
};

export default function EnterpriseSoftwareDevelopmentTampaPage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-background via-background/95 to-background">
      <CityServiceHero
        service="Enterprise Software Development"
        serviceSlug="enterprise-software-development"
        city="Tampa"
        citySlug="tampa"
        state="Florida"
        region="the Tampa Bay Area"
        h1="Enterprise Software Development Company for Complex Systems in Tampa, FL"
        description="Syntecho provides enterprise software development services for businesses in Tampa and throughout the Tampa Bay Area. We partner with local companies to build scalable, results-driven technology solutions."
        bullets={[
          'Mission-critical systems built with 99.9% uptime architecture',
          'Role-based access, audit trails, and enterprise SSO support',
          'Legacy system modernization and API-first integrations',
          'Dedicated delivery team with defined SLAs and milestones',
        ]}
      />
      <section className="py-24 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="prose prose-invert max-w-none mb-12 space-y-8">
            <section>
              <h2 className="text-3xl font-bold mt-8 mb-4">
                Enterprise Software Development Services for Tampa Businesses
              </h2>
              <p className="text-foreground/70 leading-relaxed mb-4">
                Tampa is home to growing companies across finance, cybersecurity, and logistics. Syntecho specializes in
                enterprise software development for the scale and regulatory complexity these industries demand — from
                core banking system modernization and compliance management platforms for financial institutions, to
                security operations platforms and SIEM integrations for cybersecurity firms, to enterprise
                transportation management systems for major logistics operators.
              </p>
              <p className="text-foreground/70 leading-relaxed mb-4">
                We architect and build enterprise-grade platforms with high availability, audit logging, role-based
                access controls, and deep third-party integrations across your technology ecosystem.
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
                  <strong>Custom Solutions:</strong> We build enterprise software development solutions engineered
                  specifically for your business needs.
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
                  <strong>Finance:</strong> Financial institutions and fintech companies using enterprise software to
                  replace legacy core systems, build regulatory reporting engines, automate compliance workflows, and
                  integrate across data providers, custodians, and partner APIs.
                </li>
                <li>
                  <strong>Cybersecurity:</strong> Security firms and managed security providers leveraging enterprise
                  software to build scalable SOC platforms, automate threat response workflows, manage multi-tenant
                  client environments, and maintain comprehensive audit trails.
                </li>
                <li>
                  <strong>Logistics:</strong> Third-party logistics providers and freight companies applying enterprise
                  software to orchestrate complex multi-modal shipments, manage carrier relationships, automate customs
                  documentation, and provide real-time supply chain visibility to enterprise shippers.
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
                  href="/web-development/tampa/"
                  className="p-4 rounded-lg border border-border hover:border-primary/50 transition-colors"
                >
                  <h3 className="font-bold mb-1">Web Development</h3>
                  <p className="text-sm text-foreground/60">Web platforms for the Tampa Bay area</p>
                </Link>
                <Link
                  href="/mobile-app-development/tampa/"
                  className="p-4 rounded-lg border border-border hover:border-primary/50 transition-colors"
                >
                  <h3 className="font-bold mb-1">Mobile App Development</h3>
                  <p className="text-sm text-foreground/60">iOS & Android apps for Tampa Bay</p>
                </Link>
                <Link
                  href="/cloud-migration/tampa/"
                  className="p-4 rounded-lg border border-border hover:border-primary/50 transition-colors"
                >
                  <h3 className="font-bold mb-1">Cloud Migration</h3>
                  <p className="text-sm text-foreground/60">Secure cloud adoption for Tampa Bay</p>
                </Link>
                <Link
                  href="/data-analytics/tampa/"
                  className="p-4 rounded-lg border border-border hover:border-primary/50 transition-colors"
                >
                  <h3 className="font-bold mb-1">Data Analytics</h3>
                  <p className="text-sm text-foreground/60">Business intelligence and reporting</p>
                </Link>
                <Link
                  href="/it-security-services/tampa/"
                  className="p-4 rounded-lg border border-border hover:border-primary/50 transition-colors"
                >
                  <h3 className="font-bold mb-1">IT Security Services</h3>
                  <p className="text-sm text-foreground/60">Cybersecurity for Tampa enterprises</p>
                </Link>
              </div>
            </section>

            <section>
              <h2 className="text-3xl font-bold mt-8 mb-4">Frequently Asked Questions</h2>
              <div className="space-y-6">
                <div>
                  <h3 className="font-bold text-lg mb-2">Do you serve businesses in Tampa?</h3>
                  <p className="text-foreground/70">
                    Yes. Syntecho provides enterprise software development services to businesses throughout Tampa and
                    the surrounding area. We offer flexible remote and on-site engagement models.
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
            <Link
              href="/enterprise-software-development"
              className="px-6 py-3 border-2 border-primary text-primary rounded font-bold"
            >
              View All Enterprise Software Development Services
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
