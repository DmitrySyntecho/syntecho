import Link from 'next/link';
import type { Metadata } from 'next';
import { ArrowRight } from 'lucide-react';
import { CityServiceHero } from '@/components/city/city-service-hero';

export const metadata: Metadata = {
  alternates: {
    canonical: '/enterprise-software-development/orlando',
  },
  title: 'Enterprise Software Development Company in Orlando | Syntecho',
  description:
    'Transform your business with Syntecho, the premier enterprise software development company in Orlando, specializing in custom software solutions.',
  keywords: 'enterprise software development Orlando, enterprise software development FL, software development Orlando',
  openGraph: {
    title: 'Enterprise Software Development in Orlando | Syntecho',
    description:
      'Syntecho provides enterprise software development in Orlando, FL. Serving tourism, hospitality, and simulation technology businesses. Get a free consultation.',
    type: 'website',
    url: 'https://syntecho.com/enterprise-software-development/orlando/',
  },
};

export default function EnterpriseSoftwareDevelopmentOrlandoPage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-background via-background/95 to-background">
      <CityServiceHero
        service="Enterprise Software Development"
        serviceSlug="enterprise-software-development"
        city="Orlando"
        citySlug="orlando"
        state="Florida"
        region="Central Florida"
        h1="Enterprise Software Development Company for Complex Systems in Orlando, FL"
        description="Syntecho provides enterprise software development services for businesses in Orlando and throughout Central Florida. We partner with local companies to build scalable, results-driven technology solutions."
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
                Enterprise Software Development Services for Orlando Businesses
              </h2>
              <p className="text-foreground/70 leading-relaxed mb-4">
                Orlando is home to growing companies across tourism, hospitality, and simulation technology. Syntecho
                specializes in enterprise software development that handles the scale and complexity these industries
                demand — from multi-property property management systems and large-scale ticketing platforms to
                mission-critical simulation software and enterprise resource planning tools built for Central Florida's
                largest operators.
              </p>
              <p className="text-foreground/70 leading-relaxed mb-4">
                We architect, build, and maintain enterprise-grade systems with high availability, robust security, and
                seamless integrations across your entire technology stack.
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
                  <strong>Custom Solutions:</strong> We build enterprise software development solutions engineered
                  specifically for your business needs.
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
                  <strong>Tourism:</strong> Large-scale attractions, theme parks, and destination operators using
                  enterprise software to unify ticketing, CRM, revenue management, and partner integrations into a
                  single, scalable platform.
                </li>
                <li>
                  <strong>Hospitality:</strong> Hotel groups and resort chains applying enterprise software to
                  centralize property management, automate finance and HR workflows, and integrate loyalty programs
                  across multiple locations and brands.
                </li>
                <li>
                  <strong>Simulation Technology:</strong> Defense contractors and simulation firms building enterprise
                  platforms to manage simulation asset libraries, coordinate multi-site deployments, and deliver
                  high-availability training environments for government and commercial clients.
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
                  href="/mobile-app-development/orlando/"
                  className="p-4 rounded-lg border border-border hover:border-primary/50 transition-colors"
                >
                  <h3 className="font-bold mb-1">Mobile App Development</h3>
                  <p className="text-sm text-foreground/60">iOS & Android apps for Central Florida</p>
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
                <Link
                  href="/it-security-services/orlando/"
                  className="p-4 rounded-lg border border-border hover:border-primary/50 transition-colors"
                >
                  <h3 className="font-bold mb-1">IT Security Services</h3>
                  <p className="text-sm text-foreground/60">Cybersecurity for Orlando enterprises</p>
                </Link>
              </div>
            </section>

            <section>
              <h2 className="text-3xl font-bold mt-8 mb-4">Frequently Asked Questions</h2>
              <div className="space-y-6">
                <div>
                  <h3 className="font-bold text-lg mb-2">Do you serve businesses in Orlando?</h3>
                  <p className="text-foreground/70">
                    Yes. Syntecho provides enterprise software development services to businesses throughout Orlando and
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
