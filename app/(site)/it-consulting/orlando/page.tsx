import Link from 'next/link';
import type { Metadata } from 'next';
import { ArrowRight } from 'lucide-react';
import { CityServiceHero } from '@/components/city/city-service-hero';

export const metadata: Metadata = {
  alternates: {
    canonical: '/it-consulting/orlando',
  },
  title: 'IT Consulting Company in Orlando, FL | Syntecho',
  description:
    'IT consulting in Orlando for hospitality, tourism, and simulation teams planning systems, architecture, and digital transformation across Central Florida.',
  keywords: 'it consulting Orlando, it consulting FL, software development Orlando',
  openGraph: {
    title: 'IT Consulting Company in Orlando | Syntecho',
    description:
      'IT consulting in Orlando for hospitality, tourism, and simulation teams planning systems, architecture, and digital transformation across Central Florida.',
    type: 'website',
    url: 'https://www.syntecho.com/it-consulting/orlando',
  },
};

export default function ITConsultingOrlandoPage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-background via-background/95 to-background">
      <CityServiceHero
        service="IT Consulting"
        serviceSlug="it-consulting"
        city="Orlando"
        citySlug="orlando"
        state="Florida"
        region="Central Florida"
        h1="IT Consulting & Managed Service Company in Orlando, FL"
        description="Syntecho provides IT consulting services for businesses in Orlando and throughout Central Florida. We partner with local companies to build scalable, results-driven technology solutions."
        bullets={[
          'Technology roadmaps aligned with your business objectives',
          'Digital transformation strategy and execution planning',
          'IT infrastructure audits and cost optimization',
          'Vendor selection, procurement, and implementation support',
        ]}
      />
      <section className="py-24 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="prose prose-invert max-w-none mb-12 space-y-8">
            <section>
              <h2 className="text-3xl font-bold mt-8 mb-4">IT Consulting Services for Orlando Businesses</h2>
              <p className="text-foreground/70 leading-relaxed mb-4">
                Orlando is home to growing companies across tourism, hospitality, and simulation technology. Syntecho
                provides strategic IT consulting that helps these businesses align their technology investments with
                their growth objectives — from technology roadmap planning and vendor assessments to system architecture
                reviews and digital transformation strategy.
              </p>
              <p className="text-foreground/70 leading-relaxed mb-4">
                Our consultants bring deep industry knowledge and hands-on technical expertise, giving Orlando
                businesses objective guidance that translates directly into better technology decisions and measurable
                results.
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
                  <strong>Custom Solutions:</strong> We build IT consulting solutions engineered specifically for your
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
                  <strong>Tourism:</strong> Attractions, travel companies, and destination marketers using IT consulting
                  to evaluate technology platforms, modernize legacy systems, and build a cohesive tech stack that
                  supports high visitor volumes and seamless experiences.
                </li>
                <li>
                  <strong>Hospitality:</strong> Hotels, resorts, and food-and-beverage operators leveraging IT
                  consulting to assess their current infrastructure, identify gaps, and create actionable roadmaps for
                  upgrading PMS, POS, and guest engagement systems.
                </li>
                <li>
                  <strong>Simulation Technology:</strong> Defense and training companies using IT consulting to navigate
                  complex procurement environments, evaluate emerging technologies, and build scalable architectures for
                  simulation platforms that must meet rigorous performance and compliance standards.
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
                  href="/web-development/orlando"
                  className="p-4 rounded-lg border border-border hover:border-primary/50 transition-colors"
                >
                  <h3 className="font-bold mb-1">Web Development</h3>
                  <p className="text-sm text-foreground/60">Web platforms for Central Florida</p>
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
                    Yes. Syntecho provides IT consulting services to businesses throughout Orlando and the surrounding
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
            <Link href="/it-consulting" className="px-6 py-3 border-2 border-primary text-primary rounded font-bold">
              View All IT Consulting Services
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
