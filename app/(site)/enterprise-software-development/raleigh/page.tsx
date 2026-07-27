import Link from 'next/link';
import type { Metadata } from 'next';
import { ArrowRight } from 'lucide-react';
import { CityServiceHero } from '@/components/city/city-service-hero';

export const metadata: Metadata = {
  alternates: {
    canonical: '/enterprise-software-development/raleigh',
  },
  title: 'Enterprise Software Development Company in Raleigh | Syntecho',
  description:
    'Transform your business with Syntecho, the premier enterprise software development company in Raleigh, specializing in custom software solutions.',
  keywords:
    'enterprise software development Raleigh, enterprise software North Carolina, enterprise technology Raleigh, software development Raleigh',
  openGraph: {
    title: 'Enterprise Software Development in Raleigh | Syntecho',
    description:
      'Syntecho provides enterprise software development in Raleigh, NC. Serving biotech, research, and enterprise technology businesses. Get a free consultation.',
    type: 'website',
    url: 'https://syntecho.com/enterprise-software-development/raleigh/',
  },
};

export default function EnterpriseSoftwareDevelopmentRaleighPage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-background via-background/95 to-background">
      <CityServiceHero
        service="Enterprise Software Development"
        serviceSlug="enterprise-software-development"
        city="Raleigh"
        citySlug="raleigh"
        state="North Carolina"
        region="the Research Triangle"
        h1="Enterprise Software Development Company for Complex Systems in Raleigh, NC"
        description="Syntecho provides enterprise software development services for businesses in Raleigh and throughout the Research Triangle. We partner with local companies to build scalable, results-driven technology solutions."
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
                Enterprise Software Development Services for Raleigh Businesses
              </h2>
              <p className="text-foreground/70 leading-relaxed mb-4">
                Raleigh's enterprise organizations face unique challenges: complex regulatory environments, large-scale
                data management needs, and the pressure to modernize legacy systems without disrupting ongoing
                operations. Syntecho builds enterprise-grade software platforms — including ERP integrations, workflow
                automation systems, data management tools, and internal business applications — that handle the
                complexity that off-the-shelf software cannot. We engineer solutions that integrate with your existing
                stack, comply with industry standards, and scale to support your organization's growth.
              </p>
              <p className="text-foreground/70 leading-relaxed mb-4">
                From system architecture and technical planning through development, testing, and deployment, Syntecho
                acts as a true engineering partner — not just a vendor. We bring the discipline and rigor that
                enterprise-scale projects demand while staying agile enough to adapt as your requirements evolve.
              </p>
            </section>

            <section>
              <h2 className="text-3xl font-bold mt-8 mb-4">Why Raleigh Businesses Choose Syntecho</h2>
              <ul className="list-disc pl-6 space-y-2 text-foreground/70">
                <li>
                  <strong>Industry Expertise:</strong> Extensive experience delivering enterprise software for biotech,
                  research, and technology organizations in the Research Triangle.
                </li>
                <li>
                  <strong>Custom Solutions:</strong> Platforms built specifically for your organization's processes,
                  compliance requirements, and integration landscape.
                </li>
                <li>
                  <strong>Proven Track Record:</strong> A record of delivering large-scale software projects on time and
                  within scope for demanding enterprise clients.
                </li>
                <li>
                  <strong>Full Ownership:</strong> All source code, documentation, and intellectual property remain
                  entirely yours with no licensing dependencies.
                </li>
                <li>
                  <strong>Dedicated Support:</strong> Committed engineering teams with long-term support contracts
                  available for mission-critical systems.
                </li>
              </ul>
            </section>

            <section>
              <h2 className="text-3xl font-bold mt-8 mb-4">Industries We Serve in Raleigh</h2>
              <ul className="list-disc pl-6 space-y-3 text-foreground/70">
                <li>
                  <strong>Biotech:</strong> Biotechnology and pharmaceutical companies across the Research Triangle
                  building enterprise platforms for regulatory compliance, laboratory information management, and
                  clinical operations at scale.
                </li>
                <li>
                  <strong>Research Institutions:</strong> Universities and research centers implementing enterprise
                  systems for grants management, research data governance, and cross-departmental collaboration across
                  large, complex organizations.
                </li>
                <li>
                  <strong>Enterprise Technology:</strong> Large technology companies and SaaS providers in Raleigh
                  building internal tooling, platform infrastructure, and enterprise customer-facing applications that
                  must perform reliably at scale.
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
                  href="/mobile-app-development/raleigh/"
                  className="p-4 rounded-lg border border-border hover:border-primary/50 transition-colors"
                >
                  <h3 className="font-bold mb-1">Mobile App Development</h3>
                  <p className="text-sm text-foreground/60">iOS & Android apps for Raleigh businesses</p>
                </Link>
                <Link
                  href="/ai-software-development/raleigh/"
                  className="p-4 rounded-lg border border-border hover:border-primary/50 transition-colors"
                >
                  <h3 className="font-bold mb-1">AI Software Development</h3>
                  <p className="text-sm text-foreground/60">AI-powered solutions for Research Triangle companies</p>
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
                    Yes. Syntecho provides enterprise software development services to businesses throughout Raleigh and
                    the Research Triangle. We engage with organizations of all sizes and support both remote and on-site
                    collaboration models.
                  </p>
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-2">How do I get started?</h3>
                  <p className="text-foreground/70">
                    Schedule a free consultation using the button below. We'll review your current systems, understand
                    your objectives, and propose an enterprise software approach aligned to your budget and timeline.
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
