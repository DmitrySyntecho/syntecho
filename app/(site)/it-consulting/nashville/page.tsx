import Link from 'next/link';
import type { Metadata } from 'next';
import { ArrowRight } from 'lucide-react';
import { CityServiceHero } from '@/components/city/city-service-hero';

export const metadata: Metadata = {
  alternates: {
    canonical: '/it-consulting/nashville',
  },
  title: 'IT Consulting Company in Nashville, TN | Syntecho',
  description:
    'IT consulting in Nashville for healthcare, music tech, and logistics teams needing practical roadmaps, cloud strategy, and vendor guidance that sticks.',
  keywords:
    'IT consulting Nashville, technology consulting Tennessee, IT strategy Nashville, software development Nashville',
  openGraph: {
    title: 'IT Consulting Company in Nashville | Syntecho',
    description:
      'IT consulting in Nashville for healthcare, music tech, and logistics teams needing practical roadmaps, cloud strategy, and vendor guidance that sticks.',
    type: 'website',
    url: 'https://www.syntecho.com/it-consulting/nashville',
  },
};

export default function ItConsultingNashvillePage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-background via-background/95 to-background">
      <CityServiceHero
        service="IT Consulting"
        serviceSlug="it-consulting"
        city="Nashville"
        citySlug="nashville"
        state="Tennessee"
        region="Middle Tennessee"
        h1="IT Consulting & Managed Service Company in Nashville, TN"
        description="Syntecho provides IT consulting services for businesses in Nashville and throughout Middle Tennessee. We partner with local companies to build scalable, results-driven technology solutions."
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
              <h2 className="text-3xl font-bold mt-8 mb-4">IT Consulting Services for Nashville Businesses</h2>
              <p className="text-foreground/70 leading-relaxed mb-4">
                Nashville's industries are undergoing rapid technology transformation, and the decisions organizations
                make about systems, platforms, and architecture today will shape their competitiveness for years.
                Syntecho's IT consulting practice helps Nashville businesses cut through the noise — providing honest,
                technical assessments of your current environment and practical roadmaps for where to go next. We advise
                on infrastructure modernization, cloud strategy, software architecture, technology vendor selection, and
                digital transformation planning across healthcare, music, and logistics contexts.
              </p>
              <p className="text-foreground/70 leading-relaxed mb-4">
                Our consultants are working engineers, not theorists. We provide advice grounded in real-world
                implementation experience — recommendations we're prepared to execute alongside you, not just hand over
                in a slide deck.
              </p>
            </section>

            <section>
              <h2 className="text-3xl font-bold mt-8 mb-4">Why Nashville Businesses Choose Syntecho</h2>
              <ul className="list-disc pl-6 space-y-2 text-foreground/70">
                <li>
                  <strong>Industry Expertise:</strong> In-depth knowledge of the IT challenges and regulatory
                  requirements facing healthcare IT, music tech, and logistics organizations in Nashville.
                </li>
                <li>
                  <strong>Custom Solutions:</strong> Consulting engagements designed around your specific situation,
                  organizational context, and business objectives.
                </li>
                <li>
                  <strong>Proven Track Record:</strong> A history of delivering actionable technology strategies that
                  Nashville organizations successfully execute and benefit from.
                </li>
                <li>
                  <strong>Full Ownership:</strong> All assessments, roadmaps, and deliverables are yours with no ongoing
                  dependency on Syntecho to act on them.
                </li>
                <li>
                  <strong>Dedicated Support:</strong> Ongoing advisory relationships available for organizations that
                  want continued strategic technology guidance.
                </li>
              </ul>
            </section>

            <section>
              <h2 className="text-3xl font-bold mt-8 mb-4">Industries We Serve in Nashville</h2>
              <ul className="list-disc pl-6 space-y-3 text-foreground/70">
                <li>
                  <strong>Healthcare IT:</strong> Healthcare technology companies and health systems in Nashville
                  receiving IT consulting support for EHR integration strategy, HIPAA compliance architecture, health
                  data interoperability, and technology roadmap development during growth and consolidation phases.
                </li>
                <li>
                  <strong>Music Tech:</strong> Music technology platforms and entertainment companies working with
                  Syntecho to evaluate and modernize their digital infrastructure, plan catalog technology migrations,
                  and build scalable platform architectures for Nashville's global music business.
                </li>
                <li>
                  <strong>Logistics:</strong> Transportation and supply chain companies across Middle Tennessee using IT
                  consulting to assess legacy systems, plan TMS implementations, optimize integration architectures, and
                  build technology strategies that reduce operational costs and improve service levels.
                </li>
              </ul>
            </section>

            <section>
              <h2 className="text-3xl font-bold mt-8 mb-4">Other Services in Nashville</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Link
                  href="/web-development/nashville"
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
                    Yes. Syntecho provides IT consulting services to businesses throughout Nashville and Middle
                    Tennessee. We offer project-based and ongoing retainer engagements to match your preferred
                    consulting model.
                  </p>
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-2">How do I get started?</h3>
                  <p className="text-foreground/70">
                    Schedule a free consultation using the button below. We'll learn about your technology environment
                    and business goals, then propose an engagement that delivers actionable guidance efficiently.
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
