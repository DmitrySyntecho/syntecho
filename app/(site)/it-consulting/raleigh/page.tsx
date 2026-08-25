import Link from 'next/link';
import type { Metadata } from 'next';
import { ArrowRight } from 'lucide-react';
import { CityServiceHero } from '@/components/city/city-service-hero';

export const metadata: Metadata = {
  alternates: {
    canonical: '/it-consulting/raleigh',
  },
  title: 'IT Consulting Company in Raleigh, NC | Syntecho',
  description:
    'IT consulting in Raleigh for Research Triangle biotech, research, and SaaS teams needing technology roadmaps, architecture reviews, and clearer priorities.',
  keywords:
    'IT consulting Raleigh, technology consulting North Carolina, IT strategy Raleigh, software development Raleigh',
  openGraph: {
    title: 'IT Consulting Company in Raleigh | Syntecho',
    description:
      'IT consulting in Raleigh for Research Triangle biotech, research, and SaaS teams needing technology roadmaps, architecture reviews, and clearer priorities.',
    type: 'website',
    url: 'https://www.syntecho.com/it-consulting/raleigh',
  },
};

export default function ItConsultingRaleighPage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-background via-background/95 to-background">
      <CityServiceHero
        service="IT Consulting"
        serviceSlug="it-consulting"
        city="Raleigh"
        citySlug="raleigh"
        state="North Carolina"
        region="the Research Triangle"
        h1="IT Consulting & Managed Service Company in Raleigh, NC"
        description="Syntecho provides IT consulting services for businesses in Raleigh and throughout the Research Triangle. We partner with local companies to build scalable, results-driven technology solutions."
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
              <h2 className="text-3xl font-bold mt-8 mb-4">IT Consulting Services for Raleigh Businesses</h2>
              <p className="text-foreground/70 leading-relaxed mb-4">
                Raleigh's rapidly evolving technology landscape requires organizations to make critical decisions about
                infrastructure, software architecture, team structure, and technology investments on an ongoing basis.
                Syntecho's IT consulting practice helps Research Triangle businesses cut through complexity and build
                technology strategies that align with their growth goals. We provide assessments, technology roadmaps,
                vendor evaluations, system architecture reviews, and hands-on implementation guidance for organizations
                navigating digital transformation.
              </p>
              <p className="text-foreground/70 leading-relaxed mb-4">
                Unlike generalist consulting firms, our advisors are working engineers with deep technical expertise. We
                provide recommendations we're prepared to implement — ensuring our advice is practical, realistic, and
                grounded in what actually works in production environments.
              </p>
            </section>

            <section>
              <h2 className="text-3xl font-bold mt-8 mb-4">Why Raleigh Businesses Choose Syntecho</h2>
              <ul className="list-disc pl-6 space-y-2 text-foreground/70">
                <li>
                  <strong>Industry Expertise:</strong> Deep knowledge of the technology challenges facing biotech,
                  research, and enterprise technology organizations in the Research Triangle.
                </li>
                <li>
                  <strong>Custom Solutions:</strong> Consulting engagements tailored to your specific situation — not
                  boilerplate frameworks applied generically.
                </li>
                <li>
                  <strong>Proven Track Record:</strong> A record of delivering actionable technology strategies that
                  organizations actually execute successfully.
                </li>
                <li>
                  <strong>Full Ownership:</strong> All deliverables — assessments, roadmaps, architecture documents —
                  are yours to own and act on without continued dependency.
                </li>
                <li>
                  <strong>Dedicated Support:</strong> Ongoing advisory relationships available beyond initial
                  engagements for continued strategic guidance.
                </li>
              </ul>
            </section>

            <section>
              <h2 className="text-3xl font-bold mt-8 mb-4">Industries We Serve in Raleigh</h2>
              <ul className="list-disc pl-6 space-y-3 text-foreground/70">
                <li>
                  <strong>Biotech:</strong> Biotechnology companies in the Research Triangle receiving IT consulting
                  support for compliance architecture, lab system integration, data governance, and technology decisions
                  during rapid growth phases.
                </li>
                <li>
                  <strong>Research Institutions:</strong> Universities and research centers working with Syntecho to
                  evaluate technology platforms, optimize IT infrastructure, and plan system migrations that minimize
                  disruption to ongoing research operations.
                </li>
                <li>
                  <strong>Enterprise Technology:</strong> Technology companies and SaaS organizations in Raleigh
                  leveraging IT consulting to address scalability bottlenecks, modernize aging architecture, and align
                  engineering practices with business goals.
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
                    Yes. Syntecho provides IT consulting services to businesses throughout Raleigh and the surrounding
                    Research Triangle area. We engage through project-based and retainer models depending on your needs.
                  </p>
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-2">How do I get started?</h3>
                  <p className="text-foreground/70">
                    Schedule a free consultation using the button below. We'll learn about your current technology
                    environment and business goals, then propose an engagement structure that makes sense for your
                    situation.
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
