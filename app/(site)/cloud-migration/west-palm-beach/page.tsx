import Link from 'next/link';
import type { Metadata } from 'next';
import { ArrowRight, MapPin, Phone, Mail } from 'lucide-react';
import { CityServiceHero } from '@/components/city/city-service-hero';

export const metadata: Metadata = {
  alternates: {
    canonical: '/cloud-migration/west-palm-beach',
  },
  title: 'Cloud Migration Company in West Palm Beach | Syntecho',
  description:
    "Elevate your infrastructure with Syntecho's cloud migration services in West Palm Beach, ensuring secure and efficient transitions to AWS, Azure, and Google...",
  keywords:
    'cloud migration West Palm Beach, cloud migration South Florida, cloud migration Boca Raton, cloud migration Fort Lauderdale',
  openGraph: {
    title: 'Cloud Migration Company in West Palm Beach | Syntecho',
    description:
      'Syntecho is a trusted cloud migration company in West Palm Beach, Florida. We build scalable, secure software solutions for local businesses.',
    type: 'website',
    url: 'https://www.syntecho.com/cloud-migration/west-palm-beach',
  },
};

export default function CloudMigrationWestPalmBeachPage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-background via-background/95 to-background">
      <CityServiceHero
        service="Cloud Migration"
        serviceSlug="cloud-migration"
        city="West Palm Beach"
        citySlug="west-palm-beach"
        state="Florida"
        region="South Florida"
        h1="Cloud Migration Services Company in West Palm Beach, FL"
        description="Syntecho provides cloud migration services for businesses in West Palm Beach and throughout South Florida. We partner with local companies to build scalable, results-driven technology solutions."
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
              <h2 className="text-3xl font-bold mt-8 mb-4">Cloud Migration Services in South Florida</h2>
              <p className="text-foreground/70 leading-relaxed mb-4">
                Moving to the cloud is one of the most impactful infrastructure decisions a West Palm Beach business can
                make — but a poorly planned migration can result in downtime, data loss, and runaway costs. Syntecho
                designs and executes cloud migration strategies for healthcare organizations, financial services firms,
                and real estate companies across Palm Beach County, helping them move workloads to AWS, Microsoft Azure,
                and Google Cloud Platform safely and efficiently. We handle everything from initial cloud readiness
                assessments and architecture design to data migration, application re-platforming, and post-migration
                optimization.
              </p>
              <p className="text-foreground/70 leading-relaxed mb-4">
                Our cloud engineers ensure your migration meets the regulatory requirements of your industry — including
                HIPAA for healthcare, SOC 2 for financial services, and SOX compliance where applicable — while
                minimizing disruption to your day-to-day operations.
              </p>
            </section>

            <section>
              <h2 className="text-3xl font-bold mt-8 mb-4">Why West Palm Beach Companies Choose Syntecho</h2>
              <ul className="list-disc pl-6 space-y-2 text-foreground/70">
                <li>
                  <strong>Local Partnership:</strong> We understand the South Florida business landscape and build
                  lasting relationships with our clients.
                </li>
                <li>
                  <strong>Industry Expertise:</strong> Deep experience serving healthcare, finance, and real estate
                  businesses in the region.
                </li>
                <li>
                  <strong>Proven Results:</strong> Track record of delivering scalable cloud migration solutions for
                  growing businesses.
                </li>
                <li>
                  <strong>Full Ownership:</strong> You own all code and intellectual property. No vendor lock-in.
                </li>
                <li>
                  <strong>Scalable Solutions:</strong> Systems built to grow with your business without expensive
                  replacements.
                </li>
              </ul>
            </section>

            <section>
              <h2 className="text-3xl font-bold mt-8 mb-4">Industries We Serve in West Palm Beach</h2>
              <ul className="list-disc pl-6 space-y-3 text-foreground/70">
                <li>
                  <strong>Healthcare:</strong> Medical practices, healthcare organizations, and wellness companies
                  leveraging cloud migration to improve operations and patient outcomes — including HIPAA-compliant
                  cloud infrastructure, EHR migrations to cloud-hosted environments, and disaster recovery planning.
                </li>
                <li>
                  <strong>Financial Services:</strong> Accounting firms, wealth management practices, and finance
                  companies using cloud migration for better performance and compliance — including secure financial
                  data migrations, cloud-based DR strategies, and regulatory-compliant infrastructure on AWS and Azure.
                </li>
                <li>
                  <strong>Real Estate:</strong> Real estate teams, property management companies, and development firms
                  applying cloud migration to streamline operations — including migrating property management platforms,
                  consolidating data across offices, and enabling remote access for distributed teams.
                </li>
              </ul>
            </section>

            <section>
              <h2 className="text-3xl font-bold mt-8 mb-4">Other Services in West Palm Beach</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Link
                  href="/west-palm-beach"
                  className="p-4 rounded-lg border border-border hover:border-primary/50 transition-colors"
                >
                  <h3 className="font-bold mb-1">Custom Software Development</h3>
                  <p className="text-sm text-foreground/60">Custom software for West Palm Beach businesses</p>
                </Link>
                <Link
                  href="/mobile-app-development/west-palm-beach/"
                  className="p-4 rounded-lg border border-border hover:border-primary/50 transition-colors"
                >
                  <h3 className="font-bold mb-1">Mobile App Development</h3>
                  <p className="text-sm text-foreground/60">iOS & Android apps for South Florida</p>
                </Link>
                <Link
                  href="/ai-software-development/west-palm-beach/"
                  className="p-4 rounded-lg border border-border hover:border-primary/50 transition-colors"
                >
                  <h3 className="font-bold mb-1">AI Software Development</h3>
                  <p className="text-sm text-foreground/60">AI-powered solutions for local businesses</p>
                </Link>
                <Link
                  href="/it-consulting/west-palm-beach/"
                  className="p-4 rounded-lg border border-border hover:border-primary/50 transition-colors"
                >
                  <h3 className="font-bold mb-1">IT Consulting</h3>
                  <p className="text-sm text-foreground/60">Strategic IT guidance for growing businesses</p>
                </Link>
                <Link
                  href="/it-security-services/west-palm-beach/"
                  className="p-4 rounded-lg border border-border hover:border-primary/50 transition-colors"
                >
                  <h3 className="font-bold mb-1">IT Security Services</h3>
                  <p className="text-sm text-foreground/60">Cybersecurity for South Florida businesses</p>
                </Link>
                <Link
                  href="/data-analytics/west-palm-beach/"
                  className="p-4 rounded-lg border border-border hover:border-primary/50 transition-colors"
                >
                  <h3 className="font-bold mb-1">Data Analytics</h3>
                  <p className="text-sm text-foreground/60">Business intelligence and reporting</p>
                </Link>
              </div>
            </section>

            <section>
              <h2 className="text-3xl font-bold mt-8 mb-4">Frequently Asked Questions</h2>
              <div className="space-y-6">
                <div>
                  <h3 className="font-bold text-lg mb-2">Do you serve businesses throughout South Florida?</h3>
                  <p className="text-foreground/70">
                    Yes. We serve businesses across West Palm Beach, Boca Raton, Fort Lauderdale, and throughout South
                    Florida. We offer both in-person and remote engagements.
                  </p>
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-2">How do I get started with Syntecho?</h3>
                  <p className="text-foreground/70">
                    Schedule a free consultation using the button below. We'll discuss your project, goals, and provide
                    a detailed proposal.
                  </p>
                </div>
              </div>
            </section>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            <div className="p-6 rounded-lg border border-border">
              <MapPin className="w-8 h-8 text-primary mb-4" />
              <h3 className="font-bold mb-2">Office Location</h3>
              <p className="text-foreground/60 text-sm">
                700 S. Rosemary Ave, Suite 204
                <br />
                West Palm Beach, FL, US
              </p>
            </div>
            <div className="p-6 rounded-lg border border-border">
              <Phone className="w-8 h-8 text-primary mb-4" />
              <h3 className="font-bold mb-2">Direct Support</h3>
              <p className="text-foreground/60 text-sm">Dedicated project teams and local account managers</p>
            </div>
            <div className="p-6 rounded-lg border border-border">
              <Mail className="w-8 h-8 text-primary mb-4" />
              <h3 className="font-bold mb-2">Quick Response</h3>
              <p className="text-foreground/60 text-sm">Fast communication and flexible local engagement</p>
            </div>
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
