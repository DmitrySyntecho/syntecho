import Link from 'next/link';
import type { Metadata } from 'next';
import { ArrowRight } from 'lucide-react';
import { CityServiceHero } from '@/components/city/city-service-hero';

export const metadata: Metadata = {
  alternates: {
    canonical: '/it-outsourcing/tampa',
  },
  title: 'IT Outsourcing Company in Tampa | Syntecho',
  description:
    "Transform your IT operations with Syntecho's outsourcing services in Tampa, Florida. Partner with dedicated teams and managed IT support to drive business...",
  keywords: 'it outsourcing Tampa, it outsourcing FL, software development Tampa',
  openGraph: {
    title: 'IT Outsourcing Company in Tampa | Syntecho',
    description:
      'Syntecho is a trusted it outsourcing company in Tampa, Florida. We build scalable, secure software solutions for local businesses.',
    type: 'website',
    url: 'https://www.syntecho.com/it-outsourcing/tampa',
  },
};

export default function ITOutsourcingTampaPage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-background via-background/95 to-background">
      <CityServiceHero
        service="IT Outsourcing"
        serviceSlug="it-outsourcing"
        city="Tampa"
        citySlug="tampa"
        state="Florida"
        region="the Tampa Bay Area"
        h1="IT Outsourcing Company in Tampa, FL"
        description="Syntecho provides IT outsourcing services for businesses in Tampa and throughout the Tampa Bay Area. We partner with local companies to build scalable, results-driven technology solutions."
        bullets={[
          'Dedicated offshore teams that work in your timezone',
          'Full development lifecycle from design to deployment',
          'Transparent reporting with weekly sprints and demos',
          'Scale up or down without long-term hiring commitments',
        ]}
      />
      <section className="py-24 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="prose prose-invert max-w-none mb-12 space-y-8">
            <section>
              <h2 className="text-3xl font-bold mt-8 mb-4">IT Outsourcing Services for Tampa Businesses</h2>
              <p className="text-foreground/70 leading-relaxed mb-4">
                Tampa is home to growing companies across finance, cybersecurity, and logistics. Syntecho provides
                flexible IT outsourcing models that give these businesses access to specialized engineering talent
                without the cost and complexity of building large in-house teams — from dedicated development pods for
                fintech product companies, to security engineering resources for growing cybersecurity firms, to
                logistics software teams that maintain and evolve critical supply chain platforms.
              </p>
              <p className="text-foreground/70 leading-relaxed mb-4">
                We offer staff augmentation, managed delivery, and dedicated team models, with transparent communication
                and senior-level oversight on every engagement.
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
                  <strong>Custom Solutions:</strong> We build IT outsourcing solutions engineered specifically for your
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
                  <strong>Finance:</strong> Financial institutions and fintech companies outsourcing software
                  engineering to accelerate product development, access specialized skills in payments or risk modeling,
                  and scale teams flexibly to meet regulatory project deadlines.
                </li>
                <li>
                  <strong>Cybersecurity:</strong> Security firms and MSSPs outsourcing engineering resources to build
                  and maintain security platforms, expand capacity during growth phases, and access niche expertise in
                  areas like reverse engineering, threat research, or security tooling development.
                </li>
                <li>
                  <strong>Logistics:</strong> Freight brokers and 3PLs leveraging IT outsourcing to maintain legacy TMS
                  and WMS platforms, staff integration projects with carriers and shippers, and execute digital
                  transformation initiatives without building expensive permanent technology teams.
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
                  href="/it-consulting/tampa/"
                  className="p-4 rounded-lg border border-border hover:border-primary/50 transition-colors"
                >
                  <h3 className="font-bold mb-1">IT Consulting</h3>
                  <p className="text-sm text-foreground/60">Strategic IT guidance for growing businesses</p>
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
                    Yes. Syntecho provides IT outsourcing services to businesses throughout Tampa and the surrounding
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
            <Link href="/it-outsourcing" className="px-6 py-3 border-2 border-primary text-primary rounded font-bold">
              View All IT Outsourcing Services
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
