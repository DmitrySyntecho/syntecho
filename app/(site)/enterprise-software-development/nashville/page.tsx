import Link from 'next/link';
import type { Metadata } from 'next';
import { ArrowRight } from 'lucide-react';
import { CityServiceHero } from '@/components/city/city-service-hero';

export const metadata: Metadata = {
  alternates: {
    canonical: '/enterprise-software-development/nashville',
  },
  title: 'Enterprise Software Development Company in Nashville | Syntecho',
  description:
    'Transform your business with Syntecho, the premier enterprise software development company in Nashville, specializing in custom software solutions.',
  keywords:
    'enterprise software development Nashville, enterprise software Tennessee, enterprise technology Nashville, software development Nashville',
  openGraph: {
    title: 'Enterprise Software Development in Nashville | Syntecho',
    description:
      'Syntecho provides enterprise software development in Nashville, TN. Serving healthcare IT, music tech, and logistics businesses. Get a free consultation.',
    type: 'website',
    url: 'https://syntecho.com/enterprise-software-development/nashville/',
  },
};

export default function EnterpriseSoftwareDevelopmentNashvillePage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-background via-background/95 to-background">
      <CityServiceHero
        service="Enterprise Software Development"
        serviceSlug="enterprise-software-development"
        city="Nashville"
        citySlug="nashville"
        state="Tennessee"
        region="Middle Tennessee"
        h1="Enterprise Software Development Company for Complex Systems in Nashville, TN"
        description="Syntecho provides enterprise software development services for businesses in Nashville and throughout Middle Tennessee. We partner with local companies to build scalable, results-driven technology solutions."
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
                Enterprise Software Development Services for Nashville Businesses
              </h2>
              <p className="text-foreground/70 leading-relaxed mb-4">
                Nashville's enterprise organizations operate at significant scale and in complex regulatory
                environments. Healthcare companies handle millions of patient records under strict compliance
                requirements. Music rights organizations manage massive catalogs across global distribution networks.
                Logistics companies coordinate thousands of shipments daily across complex supply chains. Syntecho
                builds the enterprise software platforms that these organizations rely on — custom-engineered for their
                specific workflows, integration requirements, and compliance obligations rather than forced to fit
                generic off-the-shelf solutions.
              </p>
              <p className="text-foreground/70 leading-relaxed mb-4">
                From system architecture through full-stack development, testing, and deployment, we serve as a true
                engineering partner — bringing enterprise-grade discipline to every project while staying responsive to
                the fast-moving priorities of Nashville's dynamic business environment.
              </p>
            </section>

            <section>
              <h2 className="text-3xl font-bold mt-8 mb-4">Why Nashville Businesses Choose Syntecho</h2>
              <ul className="list-disc pl-6 space-y-2 text-foreground/70">
                <li>
                  <strong>Industry Expertise:</strong> Deep experience building enterprise software for healthcare IT,
                  music tech, and logistics organizations across Nashville and Middle Tennessee.
                </li>
                <li>
                  <strong>Custom Solutions:</strong> Enterprise platforms built specifically for your organization's
                  processes, compliance requirements, and integration landscape.
                </li>
                <li>
                  <strong>Proven Track Record:</strong> A consistent record of successfully delivering large-scale
                  software projects for Nashville's most demanding enterprise organizations.
                </li>
                <li>
                  <strong>Full Ownership:</strong> All source code, documentation, and intellectual property remain
                  entirely yours with no ongoing licensing dependencies.
                </li>
                <li>
                  <strong>Dedicated Support:</strong> Long-term engineering partnerships and support contracts available
                  for mission-critical enterprise systems.
                </li>
              </ul>
            </section>

            <section>
              <h2 className="text-3xl font-bold mt-8 mb-4">Industries We Serve in Nashville</h2>
              <ul className="list-disc pl-6 space-y-3 text-foreground/70">
                <li>
                  <strong>Healthcare IT:</strong> Healthcare technology companies and hospital systems in Nashville
                  building enterprise platforms for population health management, revenue cycle automation, claims
                  processing, and interoperability across large, complex health systems.
                </li>
                <li>
                  <strong>Music Tech:</strong> Music technology companies and rights organizations developing enterprise
                  systems for catalog management, global royalty processing, licensing administration, and multi-channel
                  distribution at the scale Nashville's music industry demands.
                </li>
                <li>
                  <strong>Logistics:</strong> Transportation and supply chain enterprises in Middle Tennessee
                  implementing custom TMS platforms, warehouse management systems, and carrier integration hubs that
                  coordinate large freight networks efficiently.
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
                  href="/mobile-app-development/nashville/"
                  className="p-4 rounded-lg border border-border hover:border-primary/50 transition-colors"
                >
                  <h3 className="font-bold mb-1">Mobile App Development</h3>
                  <p className="text-sm text-foreground/60">iOS & Android apps for Nashville businesses</p>
                </Link>
                <Link
                  href="/ai-software-development/nashville/"
                  className="p-4 rounded-lg border border-border hover:border-primary/50 transition-colors"
                >
                  <h3 className="font-bold mb-1">AI Software Development</h3>
                  <p className="text-sm text-foreground/60">AI-powered solutions for Music City companies</p>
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
                    Yes. Syntecho provides enterprise software development services to businesses throughout Nashville
                    and Middle Tennessee. We support both remote and on-site collaboration and work with organizations
                    across all stages of digital transformation.
                  </p>
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-2">How do I get started?</h3>
                  <p className="text-foreground/70">
                    Schedule a free consultation using the button below. We'll review your current systems, understand
                    your business objectives, and propose an enterprise software approach aligned to your timeline and
                    budget.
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
