import Link from 'next/link';
import type { Metadata } from 'next';
import { ArrowRight, MapPin, Phone, Mail } from 'lucide-react';
import { CityServiceHero } from '@/components/city/city-service-hero';

export const metadata: Metadata = {
  alternates: {
    canonical: '/enterprise-software-development/west-palm-beach',
  },
  title: 'Enterprise Software Development Company in West Palm Beach | Syntecho',
  description:
    'Transform your business with Syntecho, the premier enterprise software development company in West Palm Beach, specializing in custom software solutions.',
  keywords:
    'enterprise software development West Palm Beach, enterprise software development South Florida, enterprise software development Boca Raton, enterprise software development Fort Lauderdale',
  openGraph: {
    title: 'Enterprise SW Dev Company in West Palm Beach | Syntecho',
    description:
      'Syntecho provides enterprise software development in West Palm Beach, FL. Serving healthcare, finance, and real estate businesses. Get a free consultation.',
    type: 'website',
    url: 'https://syntecho.com/enterprise-software-development/west-palm-beach/',
  },
};

export default function EnterpriseSoftwareDevelopmentWestPalmBeachPage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-background via-background/95 to-background">
      <CityServiceHero
        service="Enterprise Software Development"
        serviceSlug="enterprise-software-development"
        city="West Palm Beach"
        citySlug="west-palm-beach"
        state="Florida"
        region="South Florida"
        h1="Enterprise Software Development Company for Complex Systems in West Palm Beach, FL"
        description="Syntecho provides enterprise software development services for businesses in West Palm Beach and throughout South Florida. We partner with local companies to build scalable, results-driven technology solutions."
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
                Enterprise Software Development Services in South Florida
              </h2>
              <p className="text-foreground/70 leading-relaxed mb-4">
                Large and mid-market organizations in West Palm Beach need enterprise-grade software that handles
                complex workflows, integrates with existing systems, and scales with their growth. Syntecho engineers
                custom ERP platforms, CRM systems, workflow automation tools, and multi-tenant SaaS applications built
                to handle the demands of healthcare networks, financial services firms, and large real estate operations
                throughout Palm Beach County. We replace legacy systems, build new enterprise platforms from the ground
                up, and modernize existing software to meet current compliance and performance standards.
              </p>
              <p className="text-foreground/70 leading-relaxed mb-4">
                Our enterprise engagements follow structured delivery processes — including discovery, architecture
                design, phased development, and ongoing support — ensuring your investment is protected and your
                platform is built to last for years, not months.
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
                  <strong>Proven Results:</strong> Track record of delivering scalable enterprise software development
                  solutions for growing businesses.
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
                  leveraging enterprise software development to improve operations and patient outcomes — including EHR
                  integrations, revenue cycle management platforms, and multi-site practice management systems.
                </li>
                <li>
                  <strong>Financial Services:</strong> Accounting firms, wealth management practices, and finance
                  companies using enterprise software development for better performance and compliance — including
                  regulatory reporting platforms, portfolio management systems, and multi-entity accounting software.
                </li>
                <li>
                  <strong>Real Estate:</strong> Real estate teams, property management companies, and development firms
                  applying enterprise software development to streamline operations — including property management
                  platforms, investment tracking tools, and multi-property reporting dashboards.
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
                  href="/cloud-migration/west-palm-beach/"
                  className="p-4 rounded-lg border border-border hover:border-primary/50 transition-colors"
                >
                  <h3 className="font-bold mb-1">Cloud Migration</h3>
                  <p className="text-sm text-foreground/60">Secure cloud adoption for South Florida</p>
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
