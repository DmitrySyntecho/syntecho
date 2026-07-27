import Link from 'next/link';
import type { Metadata } from 'next';
import { ArrowRight } from 'lucide-react';
import { CityServiceHero } from '@/components/city/city-service-hero';

export const metadata: Metadata = {
  alternates: {
    canonical: '/it-outsourcing/nashville',
  },
  title: 'IT Outsourcing Company in Nashville | Syntecho',
  description:
    "Transform your IT operations with Syntecho's outsourcing services in Nashville, Tennessee. Partner with dedicated teams and managed IT support to drive...",
  keywords:
    'IT outsourcing Nashville, technology outsourcing Tennessee, software outsourcing Nashville, software development Nashville',
  openGraph: {
    title: 'IT Outsourcing Company in Nashville | Syntecho',
    description:
      'Syntecho is a trusted it outsourcing company in Nashville, Tennessee. We build scalable, secure software solutions for local businesses.',
    type: 'website',
    url: 'https://www.syntecho.com/it-outsourcing/nashville',
  },
};

export default function ItOutsourcingNashvillePage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-background via-background/95 to-background">
      <CityServiceHero
        service="IT Outsourcing"
        serviceSlug="it-outsourcing"
        city="Nashville"
        citySlug="nashville"
        state="Tennessee"
        region="Middle Tennessee"
        h1="IT Outsourcing Company in Nashville, TN"
        description="Syntecho provides IT outsourcing services for businesses in Nashville and throughout Middle Tennessee. We partner with local companies to build scalable, results-driven technology solutions."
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
              <h2 className="text-3xl font-bold mt-8 mb-4">IT Outsourcing Services for Nashville Businesses</h2>
              <p className="text-foreground/70 leading-relaxed mb-4">
                Nashville's rapid growth makes technical talent both essential and expensive to attract and retain.
                Syntecho's IT outsourcing model gives Nashville organizations flexible access to experienced engineers,
                architects, and technology specialists without the full cost and management burden of building teams
                internally. We integrate with your organization, adopt your tools and processes, and deliver like an
                internal department — with the added benefit of deep specialist expertise across healthcare compliance,
                music industry technology, and logistics systems.
              </p>
              <p className="text-foreground/70 leading-relaxed mb-4">
                Whether you need to augment your current team, build a net-new product, or manage ongoing platform
                operations, Syntecho scales with your organization's needs — engaging on project, retainer, or hybrid
                models that give you the flexibility to adjust as business conditions change.
              </p>
            </section>

            <section>
              <h2 className="text-3xl font-bold mt-8 mb-4">Why Nashville Businesses Choose Syntecho</h2>
              <ul className="list-disc pl-6 space-y-2 text-foreground/70">
                <li>
                  <strong>Industry Expertise:</strong> Engineering teams with proven experience in the compliance,
                  technical, and operational requirements of healthcare IT, music tech, and logistics businesses.
                </li>
                <li>
                  <strong>Custom Solutions:</strong> Outsourcing arrangements structured around your specific workflow,
                  technology stack, and team culture — not a one-size-fits-all delivery model.
                </li>
                <li>
                  <strong>Proven Track Record:</strong> Long-term outsourcing partnerships with Nashville organizations
                  that have grown and scaled with Syntecho's support over time.
                </li>
                <li>
                  <strong>Full Ownership:</strong> All code and deliverables are yours to take and run independently at
                  any time — full transparency guaranteed.
                </li>
                <li>
                  <strong>Dedicated Support:</strong> Consistent team assignments with direct communication — no
                  anonymous developers or rotating contacts.
                </li>
              </ul>
            </section>

            <section>
              <h2 className="text-3xl font-bold mt-8 mb-4">Industries We Serve in Nashville</h2>
              <ul className="list-disc pl-6 space-y-3 text-foreground/70">
                <li>
                  <strong>Healthcare IT:</strong> Healthcare technology companies in Nashville using IT outsourcing to
                  accelerate product development, fill specialized engineering gaps, and manage platform operations
                  while maintaining the compliance standards required by health system customers.
                </li>
                <li>
                  <strong>Music Tech:</strong> Music technology platforms and entertainment companies outsourcing
                  engineering capacity to build catalog systems, royalty engines, and digital distribution
                  infrastructure at the pace Nashville's music industry demands.
                </li>
                <li>
                  <strong>Logistics:</strong> Transportation and supply chain businesses across Middle Tennessee
                  outsourcing software development for integration platforms, operational dashboards, and carrier
                  management systems without the overhead of building permanent in-house technology departments.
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
                    Yes. Syntecho provides IT outsourcing services to businesses throughout Nashville and Middle
                    Tennessee. We offer flexible engagement models from short-term project support to long-term managed
                    team arrangements.
                  </p>
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-2">How do I get started?</h3>
                  <p className="text-foreground/70">
                    Schedule a free consultation using the button below. We'll discuss your team structure, technical
                    needs, and budget to design an outsourcing model that delivers the right expertise at the right
                    scale for your Nashville business.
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
