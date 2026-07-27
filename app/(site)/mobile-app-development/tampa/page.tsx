import Link from 'next/link';
import type { Metadata } from 'next';
import { ArrowRight } from 'lucide-react';
import { CityServiceHero } from '@/components/city/city-service-hero';

export const metadata: Metadata = {
  alternates: {
    canonical: '/mobile-app-development/tampa',
  },
  title: 'Mobile App Development Company in Tampa, FL| Syntecho',
  description:
    'Partner with a leading mobile app development company in Tampa, Florida. We specialize in creating exceptional iOS and Android experiences that drive results.',
  keywords: 'mobile app development Tampa, mobile app development FL, software development Tampa',
  openGraph: {
    title: 'Mobile App Development Company in Tampa | Syntecho',
    description:
      'Syntecho is a trusted mobile app development company in Tampa, Florida. We build scalable, secure software solutions for local businesses.',
    type: 'website',
    url: 'https://www.syntecho.com/mobile-app-development/tampa',
  },
};

export default function MobileAppDevelopmentTampaPage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-background via-background/95 to-background">
      <CityServiceHero
        service="Mobile App Development"
        serviceSlug="mobile-app-development"
        city="Tampa"
        citySlug="tampa"
        state="Florida"
        region="the Tampa Bay Area"
        h1="Mobile App Development Company for iOS & Android Experiences in Tampa, FL"
        description="Syntecho provides mobile app development services for businesses in Tampa and throughout the Tampa Bay Area. We partner with local companies to build scalable, results-driven technology solutions."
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
              <h2 className="text-3xl font-bold mt-8 mb-4">Mobile App Development Services for Tampa Businesses</h2>
              <p className="text-foreground/70 leading-relaxed mb-4">
                Tampa is home to growing companies across finance, cybersecurity, and logistics. Syntecho specializes in
                building native and cross-platform mobile applications for these industries — from secure mobile banking
                tools and biometric authentication apps for financial institutions, to security operations center mobile
                dashboards and encrypted communications apps for cybersecurity firms, to driver and dispatcher apps for
                logistics operators.
              </p>
              <p className="text-foreground/70 leading-relaxed mb-4">
                We develop iOS and Android apps using React Native and native SDKs, with a security-first approach and
                full compliance support built into every project.
              </p>
            </section>

            <section>
              <h2 className="text-3xl font-bold mt-8 mb-4">Why Tampa Businesses Choose Syntecho</h2>
              <ul className="list-disc pl-6 space-y-2 text-foreground/70">
                <li>
                  <strong>Industry Expertise:</strong> Deep experience serving finance, cybersecurity, and logistics
                  businesses in Tampa and the surrounding area.
                </li>
                <li>
                  <strong>Custom Solutions:</strong> We build mobile app development solutions engineered specifically
                  for your business needs.
                </li>
                <li>
                  <strong>Proven Track Record:</strong> Trusted by businesses across the Tampa Bay area to deliver
                  scalable technology.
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
              <h2 className="text-3xl font-bold mt-8 mb-4">Industries We Serve in Tampa</h2>
              <ul className="list-disc pl-6 space-y-3 text-foreground/70">
                <li>
                  <strong>Finance:</strong> Banks, credit unions, and investment firms using mobile apps to offer secure
                  account management, mobile payments, biometric login, and real-time financial reporting to retail and
                  institutional clients.
                </li>
                <li>
                  <strong>Cybersecurity:</strong> Security companies building mobile tools for threat monitoring, secure
                  communications, incident response management, and employee security awareness training accessible from
                  any device.
                </li>
                <li>
                  <strong>Logistics:</strong> Freight and supply chain companies leveraging mobile apps to give drivers
                  turn-by-turn routing, electronic proof of delivery, real-time load updates, and dispatchers a live
                  view of fleet operations.
                </li>
              </ul>
            </section>

            <section>
              <h2 className="text-3xl font-bold mt-8 mb-4">Other Services in Tampa</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Link
                  href="/tampa"
                  className="p-4 rounded-lg border border-border hover:border-primary/50 transition-colors"
                >
                  <h3 className="font-bold mb-1">Custom Software Development</h3>
                  <p className="text-sm text-foreground/60">Custom software for Tampa businesses</p>
                </Link>
                <Link
                  href="/web-development/tampa/"
                  className="p-4 rounded-lg border border-border hover:border-primary/50 transition-colors"
                >
                  <h3 className="font-bold mb-1">Web Development</h3>
                  <p className="text-sm text-foreground/60">Web platforms for the Tampa Bay area</p>
                </Link>
                <Link
                  href="/ai-software-development/tampa/"
                  className="p-4 rounded-lg border border-border hover:border-primary/50 transition-colors"
                >
                  <h3 className="font-bold mb-1">AI Software Development</h3>
                  <p className="text-sm text-foreground/60">AI-powered solutions for Tampa businesses</p>
                </Link>
                <Link
                  href="/it-consulting/tampa/"
                  className="p-4 rounded-lg border border-border hover:border-primary/50 transition-colors"
                >
                  <h3 className="font-bold mb-1">IT Consulting</h3>
                  <p className="text-sm text-foreground/60">Strategic IT guidance for growing businesses</p>
                </Link>
                <Link
                  href="/cloud-migration/tampa/"
                  className="p-4 rounded-lg border border-border hover:border-primary/50 transition-colors"
                >
                  <h3 className="font-bold mb-1">Cloud Migration</h3>
                  <p className="text-sm text-foreground/60">Secure cloud adoption for Tampa Bay</p>
                </Link>
                <Link
                  href="/data-analytics/tampa/"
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
                  <h3 className="font-bold text-lg mb-2">Do you serve businesses in Tampa?</h3>
                  <p className="text-foreground/70">
                    Yes. Syntecho provides mobile app development services to businesses throughout Tampa and the
                    surrounding area. We offer flexible remote and on-site engagement models.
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
