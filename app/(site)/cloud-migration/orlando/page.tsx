import Link from 'next/link';
import type { Metadata } from 'next';
import { ArrowRight } from 'lucide-react';
import { CityServiceHero } from '@/components/city/city-service-hero';

export const metadata: Metadata = {
  alternates: {
    canonical: '/cloud-migration/orlando',
  },
  title: 'Cloud Migration Company in Orlando | Syntecho',
  description:
    "Elevate your infrastructure with Syntecho's cloud migration services in Orlando, ensuring secure and efficient transitions to AWS, Azure, and Google Cloud.",
  keywords: 'cloud migration Orlando, cloud migration FL, software development Orlando',
  openGraph: {
    title: 'Cloud Migration Company in Orlando | Syntecho',
    description:
      'Syntecho is a trusted cloud migration company in Orlando, Florida. We build scalable, secure software solutions for local businesses.',
    type: 'website',
    url: 'https://www.syntecho.com/cloud-migration/orlando',
  },
};

export default function CloudMigrationOrlandoPage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-background via-background/95 to-background">
      <CityServiceHero
        service="Cloud Migration"
        serviceSlug="cloud-migration"
        city="Orlando"
        citySlug="orlando"
        state="Florida"
        region="Central Florida"
        h1="Cloud Migration Services Company in Orlando, FL"
        description="Syntecho provides cloud migration services for businesses in Orlando and throughout Central Florida. We partner with local companies to build scalable, results-driven technology solutions."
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
              <h2 className="text-3xl font-bold mt-8 mb-4">Cloud Migration Services for Orlando Businesses</h2>
              <p className="text-foreground/70 leading-relaxed mb-4">
                Orlando is home to growing companies across tourism, hospitality, and simulation technology. Syntecho
                specializes in cloud migration strategies that minimize downtime, reduce risk, and position these
                businesses for scalability — from lifting and shifting on-premise hospitality systems to AWS or Azure,
                to re-architecting legacy simulation platforms as cloud-native microservices.
              </p>
              <p className="text-foreground/70 leading-relaxed mb-4">
                We assess your current infrastructure, develop a migration roadmap, and execute the transition with the
                precision and security standards these industries require.
              </p>
            </section>

            <section>
              <h2 className="text-3xl font-bold mt-8 mb-4">Why Orlando Businesses Choose Syntecho</h2>
              <ul className="list-disc pl-6 space-y-2 text-foreground/70">
                <li>
                  <strong>Industry Expertise:</strong> Deep experience serving tourism, hospitality, and simulation
                  technology businesses in Orlando and the surrounding area.
                </li>
                <li>
                  <strong>Custom Solutions:</strong> We build cloud migration solutions engineered specifically for your
                  business needs.
                </li>
                <li>
                  <strong>Proven Track Record:</strong> Trusted by businesses across Central Florida to deliver scalable
                  technology.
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
              <h2 className="text-3xl font-bold mt-8 mb-4">Industries We Serve in Orlando</h2>
              <ul className="list-disc pl-6 space-y-3 text-foreground/70">
                <li>
                  <strong>Tourism:</strong> Attractions and travel operators migrating ticketing, CRM, and guest data
                  systems to the cloud to improve reliability, handle peak seasonal traffic, and enable real-time
                  integrations with distribution partners.
                </li>
                <li>
                  <strong>Hospitality:</strong> Hotels and resorts moving property management, point-of-sale, and
                  back-office systems to the cloud to reduce hardware costs, improve uptime across multiple properties,
                  and enable rapid deployment of new digital guest services.
                </li>
                <li>
                  <strong>Simulation Technology:</strong> Defense and training companies migrating simulation workloads
                  to secure government cloud environments (AWS GovCloud, Azure Government) to meet compliance
                  requirements and support distributed training operations.
                </li>
              </ul>
            </section>

            <section>
              <h2 className="text-3xl font-bold mt-8 mb-4">Other Services in Orlando</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Link
                  href="/orlando"
                  className="p-4 rounded-lg border border-border hover:border-primary/50 transition-colors"
                >
                  <h3 className="font-bold mb-1">Custom Software Development</h3>
                  <p className="text-sm text-foreground/60">Custom software for Orlando businesses</p>
                </Link>
                <Link
                  href="/web-development/orlando/"
                  className="p-4 rounded-lg border border-border hover:border-primary/50 transition-colors"
                >
                  <h3 className="font-bold mb-1">Web Development</h3>
                  <p className="text-sm text-foreground/60">Web platforms for Central Florida</p>
                </Link>
                <Link
                  href="/enterprise-software-development/orlando/"
                  className="p-4 rounded-lg border border-border hover:border-primary/50 transition-colors"
                >
                  <h3 className="font-bold mb-1">Enterprise Software Development</h3>
                  <p className="text-sm text-foreground/60">Enterprise solutions for Orlando businesses</p>
                </Link>
                <Link
                  href="/it-consulting/orlando/"
                  className="p-4 rounded-lg border border-border hover:border-primary/50 transition-colors"
                >
                  <h3 className="font-bold mb-1">IT Consulting</h3>
                  <p className="text-sm text-foreground/60">Strategic IT guidance for growing businesses</p>
                </Link>
                <Link
                  href="/data-analytics/orlando/"
                  className="p-4 rounded-lg border border-border hover:border-primary/50 transition-colors"
                >
                  <h3 className="font-bold mb-1">Data Analytics</h3>
                  <p className="text-sm text-foreground/60">Business intelligence and reporting</p>
                </Link>
                <Link
                  href="/it-security-services/orlando/"
                  className="p-4 rounded-lg border border-border hover:border-primary/50 transition-colors"
                >
                  <h3 className="font-bold mb-1">IT Security Services</h3>
                  <p className="text-sm text-foreground/60">Cybersecurity for Orlando businesses</p>
                </Link>
              </div>
            </section>

            <section>
              <h2 className="text-3xl font-bold mt-8 mb-4">Frequently Asked Questions</h2>
              <div className="space-y-6">
                <div>
                  <h3 className="font-bold text-lg mb-2">Do you serve businesses in Orlando?</h3>
                  <p className="text-foreground/70">
                    Yes. Syntecho provides cloud migration services to businesses throughout Orlando and the surrounding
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
            <Link href="/cloud-migration" className="px-6 py-3 border-2 border-primary text-primary rounded font-bold">
              View All Cloud Migration Services
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
