import Link from 'next/link';
import type { Metadata } from 'next';
import { ArrowRight } from 'lucide-react';
import { CityServiceHero } from '@/components/city/city-service-hero';

export const metadata: Metadata = {
  alternates: {
    canonical: '/mobile-app-development/nashville',
  },
  title: 'Mobile App Development Company in Nashville, TN| Syntecho',
  description:
    'Partner with a leading mobile app development company in Nashville, Tennessee. We specialize in creating exceptional iOS and Android experiences that drive...',
  keywords:
    'mobile app development Nashville, app development Tennessee, iOS Android Nashville, software development Nashville',
  openGraph: {
    title: 'Mobile App Development Company in Nashville | Syntecho',
    description:
      'Syntecho is a trusted mobile app development company in Nashville, Tennessee. We build scalable, secure software solutions for local businesses.',
    type: 'website',
    url: 'https://www.syntecho.com/mobile-app-development/nashville',
  },
};

export default function MobileAppDevelopmentNashvillePage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-background via-background/95 to-background">
      <CityServiceHero
        service="Mobile App Development"
        serviceSlug="mobile-app-development"
        city="Nashville"
        citySlug="nashville"
        state="Tennessee"
        region="Middle Tennessee"
        h1="Mobile App Development Company for iOS & Android Experiences in Nashville, TN"
        description="Syntecho provides mobile app development services for businesses in Nashville and throughout Middle Tennessee. We partner with local companies to build scalable, results-driven technology solutions."
        bullets={[
          'Native iOS and Android apps with exceptional performance',
          'Cross-platform development with React Native and Flutter',
          'UX-first design that drives user engagement and retention',
          'Push notifications, offline support, and API integrations',
        ]}
      />
      <section className="py-24 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="prose prose-invert max-w-none mb-12 space-y-8">
            <section>
              <h2 className="text-3xl font-bold mt-8 mb-4">Mobile App Development Services for Nashville Businesses</h2>
              <p className="text-foreground/70 leading-relaxed mb-4">
                Nashville's industries are mobile-first by nature. Healthcare providers need mobile access to patient
                data. Music industry professionals need apps that manage rights, tours, and fan engagement on the go.
                Logistics teams need real-time visibility into freight and deliveries from anywhere. Syntecho builds
                native and cross-platform mobile applications that meet these demands — engineered for reliability,
                security, and the performance that Nashville's fast-paced industries require.
              </p>
              <p className="text-foreground/70 leading-relaxed mb-4">
                We build for iOS, Android, and cross-platform using React Native, Swift, and Kotlin — selecting the
                right technology for your audience, use case, and budget. Every app we deliver is designed with the end
                user in mind and built to meet the compliance and security standards of regulated industries.
              </p>
            </section>

            <section>
              <h2 className="text-3xl font-bold mt-8 mb-4">Why Nashville Businesses Choose Syntecho</h2>
              <ul className="list-disc pl-6 space-y-2 text-foreground/70">
                <li>
                  <strong>Industry Expertise:</strong> Proven experience building mobile applications for healthcare IT,
                  music tech, and logistics companies in Nashville's competitive market.
                </li>
                <li>
                  <strong>Custom Solutions:</strong> Apps built from scratch around your specific workflows, user needs,
                  and compliance requirements — not adapted templates.
                </li>
                <li>
                  <strong>Proven Track Record:</strong> A history of delivering production-quality mobile apps for
                  high-growth Nashville organizations.
                </li>
                <li>
                  <strong>Full Ownership:</strong> Complete ownership of all source code and intellectual property with
                  no platform lock-in.
                </li>
                <li>
                  <strong>Dedicated Support:</strong> Ongoing maintenance, updates, and engineering support available
                  after launch.
                </li>
              </ul>
            </section>

            <section>
              <h2 className="text-3xl font-bold mt-8 mb-4">Industries We Serve in Nashville</h2>
              <ul className="list-disc pl-6 space-y-3 text-foreground/70">
                <li>
                  <strong>Healthcare IT:</strong> Healthcare technology companies and health systems in Nashville
                  building mobile apps for telehealth, remote patient monitoring, care team communication, and
                  HIPAA-compliant patient engagement across the care continuum.
                </li>
                <li>
                  <strong>Music Tech:</strong> Music technology platforms and entertainment companies developing mobile
                  applications for artist management, royalty distribution, live event coordination, and direct-to-fan
                  engagement for Nashville's global music brands.
                </li>
                <li>
                  <strong>Logistics:</strong> Transportation and supply chain organizations across Middle Tennessee
                  deploying mobile apps for driver dispatch, load management, real-time shipment tracking, and field
                  operations that keep distribution networks on schedule.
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
                  href="/ai-software-development/nashville/"
                  className="p-4 rounded-lg border border-border hover:border-primary/50 transition-colors"
                >
                  <h3 className="font-bold mb-1">AI Software Development</h3>
                  <p className="text-sm text-foreground/60">AI-powered solutions for Music City companies</p>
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
                  href="/it-outsourcing/nashville/"
                  className="p-4 rounded-lg border border-border hover:border-primary/50 transition-colors"
                >
                  <h3 className="font-bold mb-1">IT Outsourcing</h3>
                  <p className="text-sm text-foreground/60">Flexible tech teams for Nashville enterprises</p>
                </Link>
                <Link
                  href="/data-analytics/nashville/"
                  className="p-4 rounded-lg border border-border hover:border-primary/50 transition-colors"
                >
                  <h3 className="font-bold mb-1">Data Analytics</h3>
                  <p className="text-sm text-foreground/60">Business intelligence and reporting solutions</p>
                </Link>
              </div>
            </section>

            <section>
              <h2 className="text-3xl font-bold mt-8 mb-4">Frequently Asked Questions</h2>
              <div className="space-y-6">
                <div>
                  <h3 className="font-bold text-lg mb-2">Do you serve businesses in Nashville?</h3>
                  <p className="text-foreground/70">
                    Yes. Syntecho provides mobile app development services to businesses throughout Nashville and Middle
                    Tennessee. We work with startups and established enterprises through both remote and on-site
                    engagement models.
                  </p>
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-2">How do I get started?</h3>
                  <p className="text-foreground/70">
                    Schedule a free consultation using the button below. We'll review your app concept, technical
                    requirements, and business objectives, then provide a detailed development proposal.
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
              href="/mobile-app-development"
              className="px-6 py-3 border-2 border-primary text-primary rounded font-bold"
            >
              View All Mobile App Development Services
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
