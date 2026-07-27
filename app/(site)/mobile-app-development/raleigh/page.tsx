import Link from 'next/link';
import type { Metadata } from 'next';
import { ArrowRight } from 'lucide-react';
import { CityServiceHero } from '@/components/city/city-service-hero';

export const metadata: Metadata = {
  alternates: {
    canonical: '/mobile-app-development/raleigh',
  },
  title: 'Mobile App Development Company in Raleigh, NC| Syntecho',
  description:
    'Partner with a leading mobile app development company in Raleigh, North Carolina. We specialize in creating exceptional iOS and Android experiences that...',
  keywords:
    'mobile app development Raleigh, mobile app development North Carolina, app development Research Triangle, software development Raleigh',
  openGraph: {
    title: 'Mobile App Development Company in Raleigh | Syntecho',
    description:
      'Syntecho is a trusted mobile app development company in Raleigh, North Carolina. We build scalable, secure software solutions for local businesses.',
    type: 'website',
    url: 'https://www.syntecho.com/mobile-app-development/raleigh',
  },
};

export default function MobileAppDevelopmentRaleighPage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-background via-background/95 to-background">
      <CityServiceHero
        service="Mobile App Development"
        serviceSlug="mobile-app-development"
        city="Raleigh"
        citySlug="raleigh"
        state="North Carolina"
        region="the Research Triangle"
        h1="Mobile App Development Company for iOS & Android Experiences in Raleigh, NC"
        description="Syntecho provides mobile app development services for businesses in Raleigh and throughout the Research Triangle. We partner with local companies to build scalable, results-driven technology solutions."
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
              <h2 className="text-3xl font-bold mt-8 mb-4">Mobile App Development Services for Raleigh Businesses</h2>
              <p className="text-foreground/70 leading-relaxed mb-4">
                The Research Triangle's innovation-driven economy requires mobile applications that can handle complex
                data, integrate with enterprise systems, and meet the compliance demands of regulated industries.
                Syntecho builds native and cross-platform mobile apps for biotech companies managing clinical workflows,
                research organizations enabling field data collection, and enterprise technology firms extending their
                platforms to mobile users. Every app we build is engineered for performance, security, and long-term
                maintainability.
              </p>
              <p className="text-foreground/70 leading-relaxed mb-4">
                From React Native to Swift and Kotlin, our engineers select the right technology for your use case —
                delivering apps that feel native, perform reliably, and scale with your organization's growth across the
                Raleigh market and beyond.
              </p>
            </section>

            <section>
              <h2 className="text-3xl font-bold mt-8 mb-4">Why Raleigh Businesses Choose Syntecho</h2>
              <ul className="list-disc pl-6 space-y-2 text-foreground/70">
                <li>
                  <strong>Industry Expertise:</strong> Proven experience developing mobile applications for biotech,
                  research, and enterprise technology companies in the Research Triangle.
                </li>
                <li>
                  <strong>Custom Solutions:</strong> Apps built from scratch around your specific workflows, compliance
                  requirements, and user experience needs.
                </li>
                <li>
                  <strong>Proven Track Record:</strong> A history of delivering complex mobile projects for high-growth
                  organizations in regulated and competitive markets.
                </li>
                <li>
                  <strong>Full Ownership:</strong> You own all source code and intellectual property with no platform
                  lock-in or ongoing licensing fees.
                </li>
                <li>
                  <strong>Dedicated Support:</strong> A committed engineering team available throughout development and
                  post-launch maintenance.
                </li>
              </ul>
            </section>

            <section>
              <h2 className="text-3xl font-bold mt-8 mb-4">Industries We Serve in Raleigh</h2>
              <ul className="list-disc pl-6 space-y-3 text-foreground/70">
                <li>
                  <strong>Biotech:</strong> Biotech and life sciences companies building mobile apps for lab management,
                  clinical trial data collection, and secure communication between research teams across the Triangle.
                </li>
                <li>
                  <strong>Research Institutions:</strong> Universities and research organizations deploying mobile tools
                  for fieldwork, survey collection, and data sharing that integrate with existing academic
                  infrastructure.
                </li>
                <li>
                  <strong>Enterprise Technology:</strong> SaaS providers and large technology companies in Raleigh
                  extending their platforms with high-performance mobile experiences for enterprise users and external
                  customers.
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
                  href="/ai-software-development/raleigh/"
                  className="p-4 rounded-lg border border-border hover:border-primary/50 transition-colors"
                >
                  <h3 className="font-bold mb-1">AI Software Development</h3>
                  <p className="text-sm text-foreground/60">AI-powered solutions for Research Triangle companies</p>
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
                  href="/it-outsourcing/raleigh/"
                  className="p-4 rounded-lg border border-border hover:border-primary/50 transition-colors"
                >
                  <h3 className="font-bold mb-1">IT Outsourcing</h3>
                  <p className="text-sm text-foreground/60">Flexible tech teams for Raleigh enterprises</p>
                </Link>
                <Link
                  href="/data-analytics/raleigh/"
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
                  <h3 className="font-bold text-lg mb-2">Do you serve businesses in Raleigh?</h3>
                  <p className="text-foreground/70">
                    Yes. Syntecho provides mobile app development services to businesses throughout Raleigh and the
                    surrounding Research Triangle area. We work with companies of all sizes through remote and on-site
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
