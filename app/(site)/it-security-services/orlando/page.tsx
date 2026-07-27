import Link from 'next/link';
import type { Metadata } from 'next';
import { ArrowRight } from 'lucide-react';
import { CityServiceHero } from '@/components/city/city-service-hero';

export const metadata: Metadata = {
  alternates: {
    canonical: '/it-security-services/orlando',
  },
  title: 'IT Security Solutions & Services in Orlando, FL| Syntecho',
  description:
    "Protect your business with Syntecho's IT security services in Orlando, safeguarding your infrastructure and sensitive data from evolving cyber threats.",
  keywords: 'it security services Orlando, it security services FL, software development Orlando',
  openGraph: {
    title: 'IT Security Services Company in Orlando | Syntecho',
    description:
      'Syntecho provides it security services in Orlando, FL. Serving tourism, hospitality, and simulation technology businesses. Get a free consultation.',
    type: 'website',
    url: 'https://syntecho.com/it-security-services/orlando/',
  },
};

export default function ITSecurityServicesOrlandoPage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-background via-background/95 to-background">
      <CityServiceHero
        service="IT Security Services"
        serviceSlug="it-security-services"
        city="Orlando"
        citySlug="orlando"
        state="Florida"
        region="Central Florida"
        h1="IT Security Services Company in Orlando, FL"
        description="Syntecho provides IT security services for businesses in Orlando and throughout Central Florida. We partner with local companies to build scalable, results-driven technology solutions."
        bullets={[
          'Vulnerability assessments and penetration testing',
          '24/7 security monitoring and incident response',
          'SOC 2, HIPAA, and ISO 27001 compliance support',
          'Endpoint protection and network security',
        ]}
      />
      <section className="py-24 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="prose prose-invert max-w-none mb-12 space-y-8">
            <section>
              <h2 className="text-3xl font-bold mt-8 mb-4">IT Security Services for Orlando Businesses</h2>
              <p className="text-foreground/70 leading-relaxed mb-4">
                Orlando is home to growing companies across tourism, hospitality, and simulation technology. Syntecho
                provides comprehensive IT security services that protect the sensitive data, guest information, and
                critical systems these industries depend on — from PCI DSS compliance for payment processing and
                vulnerability assessments for hospitality platforms to security architecture reviews for defense
                simulation systems.
              </p>
              <p className="text-foreground/70 leading-relaxed mb-4">
                We help Orlando businesses identify and mitigate security risks, meet regulatory requirements, and build
                security-first cultures that protect their operations and their customers.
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
                  <strong>Custom Solutions:</strong> We build IT security solutions engineered specifically for your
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
                  <strong>Tourism:</strong> Attractions and travel companies protecting high-volume payment systems,
                  guest databases, and online booking platforms against fraud, data breaches, and cyberattacks that
                  could disrupt operations or compromise visitor trust.
                </li>
                <li>
                  <strong>Hospitality:</strong> Hotels and resorts ensuring PCI compliance for payment processing,
                  securing Wi-Fi networks across large properties, and protecting guest personal data stored across
                  property management and loyalty systems.
                </li>
                <li>
                  <strong>Simulation Technology:</strong> Defense contractors and simulation firms implementing rigorous
                  security controls, CMMC compliance frameworks, and secure software development lifecycle practices
                  required for government and defense contracts.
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
                  href="/it-outsourcing/orlando/"
                  className="p-4 rounded-lg border border-border hover:border-primary/50 transition-colors"
                >
                  <h3 className="font-bold mb-1">IT Outsourcing</h3>
                  <p className="text-sm text-foreground/60">Managed IT services for Orlando businesses</p>
                </Link>
                <Link
                  href="/cloud-migration/orlando/"
                  className="p-4 rounded-lg border border-border hover:border-primary/50 transition-colors"
                >
                  <h3 className="font-bold mb-1">Cloud Migration</h3>
                  <p className="text-sm text-foreground/60">Secure cloud adoption for Central Florida</p>
                </Link>
                <Link
                  href="/data-analytics/orlando/"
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
                  <h3 className="font-bold text-lg mb-2">Do you serve businesses in Orlando?</h3>
                  <p className="text-foreground/70">
                    Yes. Syntecho provides IT security services to businesses throughout Orlando and the surrounding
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
            <Link
              href="/it-security-services"
              className="px-6 py-3 border-2 border-primary text-primary rounded font-bold"
            >
              View All IT Security Services
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
