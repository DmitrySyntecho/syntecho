import Link from 'next/link';
import type { Metadata } from 'next';
import { ArrowRight } from 'lucide-react';
import { CityServiceHero } from '@/components/city/city-service-hero';

export const metadata: Metadata = {
  alternates: {
    canonical: '/it-security-services/raleigh',
  },
  title: 'IT Security Solutions & Services in Raleigh, NC| Syntecho',
  description:
    "Protect your business with Syntecho's IT security services in Raleigh, safeguarding your infrastructure and sensitive data from evolving cyber threats.",
  keywords:
    'IT security services Raleigh, cybersecurity North Carolina, information security Raleigh, software development Raleigh',
  openGraph: {
    title: 'IT Security Services Company in Raleigh | Syntecho',
    description:
      'Syntecho provides it security services in Raleigh, NC. Serving biotech, research, and enterprise technology businesses. Get a free consultation.',
    type: 'website',
    url: 'https://syntecho.com/it-security-services/raleigh/',
  },
};

export default function ItSecurityServicesRaleighPage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-background via-background/95 to-background">
      <CityServiceHero
        service="IT Security Services"
        serviceSlug="it-security-services"
        city="Raleigh"
        citySlug="raleigh"
        state="North Carolina"
        region="the Research Triangle"
        h1="IT Security Services Company in Raleigh, NC"
        description="Syntecho provides IT security services for businesses in Raleigh and throughout the Research Triangle. We partner with local companies to build scalable, results-driven technology solutions."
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
              <h2 className="text-3xl font-bold mt-8 mb-4">IT Security Services for Raleigh Businesses</h2>
              <p className="text-foreground/70 leading-relaxed mb-4">
                The Research Triangle's concentration of intellectual property — from biotech research and clinical data
                to enterprise software and proprietary algorithms — makes Raleigh-area organizations high-value targets
                for cyberattacks. Syntecho provides comprehensive IT security services including security assessments,
                penetration testing, application security reviews, compliance preparation (HIPAA, SOC 2, FDA 21 CFR Part
                11), incident response planning, and secure software development practices. We help organizations
                identify vulnerabilities before attackers do and build the security posture required to operate in
                regulated and competitive markets.
              </p>
              <p className="text-foreground/70 leading-relaxed mb-4">
                Our security engineers embed practical, developer-friendly security practices into your SDLC — making it
                easier for engineering teams to ship secure code without sacrificing velocity. We treat security as an
                engineering discipline, not a checkbox exercise.
              </p>
            </section>

            <section>
              <h2 className="text-3xl font-bold mt-8 mb-4">Why Raleigh Businesses Choose Syntecho</h2>
              <ul className="list-disc pl-6 space-y-2 text-foreground/70">
                <li>
                  <strong>Industry Expertise:</strong> Hands-on experience with the security and compliance requirements
                  of biotech, research, and enterprise technology organizations across the Research Triangle.
                </li>
                <li>
                  <strong>Custom Solutions:</strong> Security programs designed around your specific threat model,
                  regulatory obligations, and existing technology stack.
                </li>
                <li>
                  <strong>Proven Track Record:</strong> A record of helping Raleigh organizations successfully pass
                  compliance audits and remediate critical vulnerabilities.
                </li>
                <li>
                  <strong>Full Ownership:</strong> All security documentation, policies, and findings reports are yours
                  — no subscription required to access your own security data.
                </li>
                <li>
                  <strong>Dedicated Support:</strong> Ongoing security monitoring, retesting, and advisory support
                  available on retainer for continuous protection.
                </li>
              </ul>
            </section>

            <section>
              <h2 className="text-3xl font-bold mt-8 mb-4">Industries We Serve in Raleigh</h2>
              <ul className="list-disc pl-6 space-y-3 text-foreground/70">
                <li>
                  <strong>Biotech:</strong> Life sciences and biotechnology companies in the Research Triangle
                  implementing HIPAA compliance programs, securing research data systems, and meeting FDA cybersecurity
                  guidance for software used in clinical environments.
                </li>
                <li>
                  <strong>Research Institutions:</strong> Universities and research organizations protecting sensitive
                  research IP, meeting federal grant security requirements, and securing systems that handle
                  confidential participant data.
                </li>
                <li>
                  <strong>Enterprise Technology:</strong> Software companies and technology firms in Raleigh pursuing
                  SOC 2 certification, securing customer-facing applications, and embedding security practices into
                  engineering workflows to meet enterprise customer requirements.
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
                  href="/it-outsourcing/raleigh/"
                  className="p-4 rounded-lg border border-border hover:border-primary/50 transition-colors"
                >
                  <h3 className="font-bold mb-1">IT Outsourcing</h3>
                  <p className="text-sm text-foreground/60">Flexible tech teams for Raleigh enterprises</p>
                </Link>
                <Link
                  href="/cloud-migration/raleigh/"
                  className="p-4 rounded-lg border border-border hover:border-primary/50 transition-colors"
                >
                  <h3 className="font-bold mb-1">Cloud Migration</h3>
                  <p className="text-sm text-foreground/60">Secure cloud adoption for Raleigh enterprises</p>
                </Link>
                <Link
                  href="/data-analytics/raleigh/"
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
                  <h3 className="font-bold text-lg mb-2">Do you serve businesses in Raleigh?</h3>
                  <p className="text-foreground/70">
                    Yes. Syntecho provides IT security services to businesses throughout Raleigh and the Research
                    Triangle area. We support organizations at every stage of security maturity, from initial
                    assessments to mature continuous security programs.
                  </p>
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-2">How do I get started?</h3>
                  <p className="text-foreground/70">
                    Schedule a free consultation using the button below. We'll review your current security posture,
                    identify your highest-priority risks, and propose a practical path to stronger protection and
                    compliance.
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
