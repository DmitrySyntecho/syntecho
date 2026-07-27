import Link from 'next/link';
import type { Metadata } from 'next';
import { ArrowRight } from 'lucide-react';
import { CityServiceHero } from '@/components/city/city-service-hero';

export const metadata: Metadata = {
  alternates: {
    canonical: '/it-security-services/nashville',
  },
  title: 'IT Security Solutions & Services in Nashville, TN| Syntecho',
  description:
    "Protect your business with Syntecho's IT security services in Nashville, safeguarding your infrastructure and sensitive data from evolving cyber threats.",
  keywords:
    'IT security services Nashville, cybersecurity Tennessee, information security Nashville, software development Nashville',
  openGraph: {
    title: 'IT Security Services Company in Nashville | Syntecho',
    description:
      'Syntecho provides it security services in Nashville, TN. Serving healthcare IT, music tech, and logistics businesses. Get a free consultation.',
    type: 'website',
    url: 'https://syntecho.com/it-security-services/nashville/',
  },
};

export default function ItSecurityServicesNashvillePage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-background via-background/95 to-background">
      <CityServiceHero
        service="IT Security Services"
        serviceSlug="it-security-services"
        city="Nashville"
        citySlug="nashville"
        state="Tennessee"
        region="Middle Tennessee"
        h1="IT Security Services Company in Nashville, TN"
        description="Syntecho provides IT security services for businesses in Nashville and throughout Middle Tennessee. We partner with local companies to build scalable, results-driven technology solutions."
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
              <h2 className="text-3xl font-bold mt-8 mb-4">IT Security Services for Nashville Businesses</h2>
              <p className="text-foreground/70 leading-relaxed mb-4">
                Nashville organizations handle sensitive data at scale — patient health information under HIPAA,
                proprietary music rights and royalty data, and supply chain information that logistics customers trust
                you to protect. A security breach in any of these industries carries severe regulatory, financial, and
                reputational consequences. Syntecho provides comprehensive IT security services including security
                assessments, penetration testing, application security reviews, HIPAA compliance preparation, SOC 2
                readiness, incident response planning, and secure software development practice integration for
                engineering teams across Nashville.
              </p>
              <p className="text-foreground/70 leading-relaxed mb-4">
                We approach security pragmatically — identifying the risks that matter most for your specific industry
                and threat model, and building practical security programs that organizations can actually sustain
                rather than overcomplicated frameworks that create compliance theater without real protection.
              </p>
            </section>

            <section>
              <h2 className="text-3xl font-bold mt-8 mb-4">Why Nashville Businesses Choose Syntecho</h2>
              <ul className="list-disc pl-6 space-y-2 text-foreground/70">
                <li>
                  <strong>Industry Expertise:</strong> Deep knowledge of the security and compliance requirements of
                  healthcare IT, music tech, and logistics organizations operating in Nashville's regulated market.
                </li>
                <li>
                  <strong>Custom Solutions:</strong> Security programs built around your specific threat model,
                  compliance obligations, and technology environment — not boilerplate frameworks.
                </li>
                <li>
                  <strong>Proven Track Record:</strong> A record of helping Nashville organizations pass compliance
                  audits, remediate critical findings, and build lasting security improvements.
                </li>
                <li>
                  <strong>Full Ownership:</strong> All security documentation, policies, and assessment reports belong
                  to you — no subscription required to access your security posture data.
                </li>
                <li>
                  <strong>Dedicated Support:</strong> Ongoing security monitoring, retesting, and advisory retainer
                  support available for organizations that need continuous security partnership.
                </li>
              </ul>
            </section>

            <section>
              <h2 className="text-3xl font-bold mt-8 mb-4">Industries We Serve in Nashville</h2>
              <ul className="list-disc pl-6 space-y-3 text-foreground/70">
                <li>
                  <strong>Healthcare IT:</strong> Healthcare technology companies and health systems in Nashville
                  implementing HIPAA security programs, conducting application penetration testing, building
                  BAA-compliant vendor management processes, and meeting the security requirements of enterprise health
                  system customers.
                </li>
                <li>
                  <strong>Music Tech:</strong> Music technology platforms and entertainment companies protecting
                  proprietary catalog data, artist contract information, and royalty systems from unauthorized access —
                  including application security reviews and access control implementations that safeguard Nashville's
                  valuable music rights data.
                </li>
                <li>
                  <strong>Logistics:</strong> Transportation and supply chain organizations across Middle Tennessee
                  securing operational systems, carrier integrations, and customer data from breaches and ransomware —
                  including incident response planning for the operational disruption that cybersecurity events cause in
                  time-sensitive freight networks.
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
                  href="/it-outsourcing/nashville/"
                  className="p-4 rounded-lg border border-border hover:border-primary/50 transition-colors"
                >
                  <h3 className="font-bold mb-1">IT Outsourcing</h3>
                  <p className="text-sm text-foreground/60">Flexible tech teams for Nashville enterprises</p>
                </Link>
                <Link
                  href="/cloud-migration/nashville/"
                  className="p-4 rounded-lg border border-border hover:border-primary/50 transition-colors"
                >
                  <h3 className="font-bold mb-1">Cloud Migration</h3>
                  <p className="text-sm text-foreground/60">Secure cloud adoption for Nashville enterprises</p>
                </Link>
                <Link
                  href="/data-analytics/nashville/"
                  className="p-4 rounded-lg border border-border hover:border-primary/50 transition-colors"
                >
                  <h3 className="font-bold mb-1">Data Analytics</h3>
                  <p className="text-sm text-foreground/60">Business intelligence and reporting solutions</p>
                </Link>
              </div>
            </section>

            <section>
              <h2 className="text-3xl font-bold mt-8 mb-4">Frequently Asked Questions</h2>
              <div className="space-y-6">
                <div>
                  <h3 className="font-bold text-lg mb-2">Do you serve businesses in Nashville?</h3>
                  <p className="text-foreground/70">
                    Yes. Syntecho provides IT security services to businesses throughout Nashville and Middle Tennessee.
                    We support organizations from initial security assessments through mature continuous security
                    programs tailored to each industry's requirements.
                  </p>
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-2">How do I get started?</h3>
                  <p className="text-foreground/70">
                    Schedule a free consultation using the button below. We'll review your current security posture,
                    identify your most critical risks, and propose a practical security improvement plan that makes
                    sense for your Nashville business and industry.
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
