import Link from 'next/link';
import type { Metadata } from 'next';
import { ArrowRight } from 'lucide-react';
import { CityServiceHero } from '@/components/city/city-service-hero';

export const metadata: Metadata = {
  alternates: {
    canonical: '/it-outsourcing/orlando',
  },
  title: 'IT Outsourcing Company in Orlando | Syntecho',
  description:
    "Transform your IT operations with Syntecho's outsourcing services in Orlando, Florida. Partner with dedicated teams and managed IT support to drive business...",
  keywords: 'it outsourcing Orlando, it outsourcing FL, software development Orlando',
  openGraph: {
    title: 'IT Outsourcing Company in Orlando | Syntecho',
    description:
      'Syntecho is a trusted it outsourcing company in Orlando, Florida. We build scalable, secure software solutions for local businesses.',
    type: 'website',
    url: 'https://www.syntecho.com/it-outsourcing/orlando',
  },
};

export default function ITOutsourcingOrlandoPage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-background via-background/95 to-background">
      <CityServiceHero
        service="IT Outsourcing"
        serviceSlug="it-outsourcing"
        city="Orlando"
        citySlug="orlando"
        state="Florida"
        region="Central Florida"
        h1="IT Outsourcing Company in Orlando, FL"
        description="Syntecho provides IT outsourcing services for businesses in Orlando and throughout Central Florida. We partner with local companies to build scalable, results-driven technology solutions."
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
              <h2 className="text-3xl font-bold mt-8 mb-4">IT Outsourcing Services for Orlando Businesses</h2>
              <p className="text-foreground/70 leading-relaxed mb-4">
                Orlando is home to growing companies across tourism, hospitality, and simulation technology. Syntecho
                provides flexible IT outsourcing models that allow these businesses to scale their technology
                capabilities without the overhead of building large in-house teams — from dedicated development squads
                and staff augmentation to fully managed software delivery.
              </p>
              <p className="text-foreground/70 leading-relaxed mb-4">
                Whether you need to extend your existing team, fill a skills gap, or outsource an entire product line,
                Syntecho delivers the talent and processes to keep your technology moving forward.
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
                  <strong>Custom Solutions:</strong> We build IT outsourcing solutions engineered specifically for your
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
                  <strong>Tourism:</strong> Attractions and travel businesses using IT outsourcing to access specialized
                  development talent for seasonal platform builds, app launches, and ongoing feature development without
                  the cost of permanent hires.
                </li>
                <li>
                  <strong>Hospitality:</strong> Hotels and resort groups leveraging IT outsourcing to manage technology
                  teams across multiple properties, maintain critical systems, and accelerate digital transformation
                  initiatives without expanding internal headcount.
                </li>
                <li>
                  <strong>Simulation Technology:</strong> Defense and simulation firms outsourcing software engineering
                  to access specialized skills in real-time systems, embedded development, and 3D visualization that are
                  difficult to source locally.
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
                  href="/it-consulting/orlando/"
                  className="p-4 rounded-lg border border-border hover:border-primary/50 transition-colors"
                >
                  <h3 className="font-bold mb-1">IT Consulting</h3>
                  <p className="text-sm text-foreground/60">Strategic IT guidance for growing businesses</p>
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
                    Yes. Syntecho provides IT outsourcing services to businesses throughout Orlando and the surrounding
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
            <Link href="/it-outsourcing" className="px-6 py-3 border-2 border-primary text-primary rounded font-bold">
              View All IT Outsourcing Services
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
