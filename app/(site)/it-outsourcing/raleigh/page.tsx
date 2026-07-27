import Link from 'next/link';
import type { Metadata } from 'next';
import { ArrowRight } from 'lucide-react';
import { CityServiceHero } from '@/components/city/city-service-hero';

export const metadata: Metadata = {
  alternates: {
    canonical: '/it-outsourcing/raleigh',
  },
  title: 'IT Outsourcing Company in Raleigh | Syntecho',
  description:
    "Transform your IT operations with Syntecho's outsourcing services in Raleigh, North Carolina. Partner with dedicated teams and managed IT support to drive...",
  keywords:
    'IT outsourcing Raleigh, technology outsourcing North Carolina, software outsourcing Raleigh, software development Raleigh',
  openGraph: {
    title: 'IT Outsourcing Company in Raleigh | Syntecho',
    description:
      'Syntecho is a trusted it outsourcing company in Raleigh, North Carolina. We build scalable, secure software solutions for local businesses.',
    type: 'website',
    url: 'https://www.syntecho.com/it-outsourcing/raleigh',
  },
};

export default function ItOutsourcingRaleighPage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-background via-background/95 to-background">
      <CityServiceHero
        service="IT Outsourcing"
        serviceSlug="it-outsourcing"
        city="Raleigh"
        citySlug="raleigh"
        state="North Carolina"
        region="the Research Triangle"
        h1="IT Outsourcing Company in Raleigh, NC"
        description="Syntecho provides IT outsourcing services for businesses in Raleigh and throughout the Research Triangle. We partner with local companies to build scalable, results-driven technology solutions."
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
              <h2 className="text-3xl font-bold mt-8 mb-4">IT Outsourcing Services for Raleigh Businesses</h2>
              <p className="text-foreground/70 leading-relaxed mb-4">
                Raleigh's competitive technology talent market makes it expensive and time-consuming to build and
                maintain an in-house engineering team. Syntecho's IT outsourcing model gives Research Triangle
                organizations access to skilled engineers, architects, and technology specialists on a flexible basis —
                without the recruiting overhead, benefits costs, and management burden of growing headcount internally.
                We embed with your team, align to your processes, and deliver like an internal department.
              </p>
              <p className="text-foreground/70 leading-relaxed mb-4">
                Whether you need to augment an existing team with specialized skills, fully outsource product
                development, or manage ongoing IT operations, Syntecho scales up or down with your needs. We serve as a
                long-term technology partner — not just a contractor relationship.
              </p>
            </section>

            <section>
              <h2 className="text-3xl font-bold mt-8 mb-4">Why Raleigh Businesses Choose Syntecho</h2>
              <ul className="list-disc pl-6 space-y-2 text-foreground/70">
                <li>
                  <strong>Industry Expertise:</strong> Experienced engineering teams familiar with the compliance,
                  security, and technical requirements of biotech, research, and enterprise technology sectors.
                </li>
                <li>
                  <strong>Custom Solutions:</strong> Outsourcing arrangements structured to match your workflow,
                  toolchain, and team culture — not a generic delivery model.
                </li>
                <li>
                  <strong>Proven Track Record:</strong> Successful long-term outsourcing partnerships with Raleigh-area
                  organizations across multiple industries.
                </li>
                <li>
                  <strong>Full Ownership:</strong> All code and deliverables are yours. We work transparently and hand
                  over everything cleanly at any point.
                </li>
                <li>
                  <strong>Dedicated Support:</strong> Consistent team assignments with direct communication channels —
                  no rotating anonymous developers.
                </li>
              </ul>
            </section>

            <section>
              <h2 className="text-3xl font-bold mt-8 mb-4">Industries We Serve in Raleigh</h2>
              <ul className="list-disc pl-6 space-y-3 text-foreground/70">
                <li>
                  <strong>Biotech:</strong> Biotechnology and life sciences companies in the Research Triangle using IT
                  outsourcing to accelerate software development without the compliance risks of rapid unvetted hiring.
                </li>
                <li>
                  <strong>Research Institutions:</strong> Academic and research organizations outsourcing software
                  development for grants management systems, research portals, and data infrastructure without building
                  permanent technical departments.
                </li>
                <li>
                  <strong>Enterprise Technology:</strong> Technology companies in Raleigh using Syntecho as an extended
                  engineering team to speed up product delivery, fill specialized skill gaps, and manage development
                  overflow during growth phases.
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
                    Yes. Syntecho provides IT outsourcing services to businesses throughout Raleigh and the Research
                    Triangle area. We offer both project-based and ongoing managed team arrangements to fit your needs.
                  </p>
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-2">How do I get started?</h3>
                  <p className="text-foreground/70">
                    Schedule a free consultation using the button below. We'll discuss your team structure, technical
                    needs, and budget to propose an outsourcing arrangement that delivers real results.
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
