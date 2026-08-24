import Link from 'next/link';
import type { Metadata } from 'next';
import { ArrowRight, MapPin, Phone, Mail } from 'lucide-react';
import { CityServiceHero } from '@/components/city/city-service-hero';

export const metadata: Metadata = {
  alternates: {
    canonical: '/web-development/west-palm-beach',
  },
  title: 'Web Development Company in West Palm Beach | Syntecho',
  description:
    'Elevate your online presence with our expert web development company in West Palm Beach, focused on creating scalable digital products that drive success',
  keywords:
    'web development West Palm Beach, web development South Florida, web development Boca Raton, web development Fort Lauderdale',
  openGraph: {
    title: 'Web Development Company in West Palm Beach | Syntecho',
    description:
      'Syntecho is a trusted web development company in West Palm Beach, Florida. We build scalable, secure software solutions for local businesses.',
    type: 'website',
    url: 'https://www.syntecho.com/web-development/west-palm-beach',
  },
};

export default function WebDevelopmentWestPalmBeachPage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-background via-background/95 to-background">
      <CityServiceHero
        service="Web Development"
        serviceSlug="web-development"
        city="West Palm Beach"
        citySlug="west-palm-beach"
        state="Florida"
        region="South Florida"
        h1="Web Development Company in West Palm Beach, FL for Scalable Digital Products"
        description="Syntecho provides web development services for businesses in West Palm Beach and throughout South Florida. We partner with local companies to build scalable, results-driven technology solutions."
        bullets={[
          'Custom web apps with React, Next.js, and modern stacks',
          'Mobile-first responsive design on every device',
          'Performance-optimized for speed and Core Web Vitals',
          'API integrations with your existing tools and platforms',
        ]}
      />
      <section className="py-24 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="prose prose-invert max-w-none mb-12 space-y-8">
            <section>
              <h2 className="text-3xl font-bold mt-8 mb-4">Web Development Services in South Florida</h2>
              <p className="text-foreground/70 leading-relaxed mb-4">
                West Palm Beach businesses need more than a basic website — they need a performant, conversion-focused
                digital presence that reflects their brand and drives measurable results. Syntecho designs and develops
                custom websites, web applications, and e-commerce platforms for healthcare practices, financial services
                firms, and real estate companies throughout Palm Beach County. Whether you need a patient portal, a
                client-facing financial dashboard, or a property listing platform, our engineers build solutions that
                are fast, secure, and built to scale.
              </p>
              <p className="text-foreground/70 leading-relaxed mb-4">
                We use modern technology stacks including React, Next.js, and Node.js to deliver web experiences that
                meet the high expectations of South Florida's competitive business environment. Every project is built
                from scratch to your specifications — no generic templates or cookie-cutter solutions.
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
                  <strong>Proven Results:</strong> Track record of delivering scalable web development solutions for
                  growing businesses.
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
                  leveraging web development to improve operations and patient outcomes — from HIPAA-compliant patient
                  portals to appointment booking systems.
                </li>
                <li>
                  <strong>Financial Services:</strong> Accounting firms, wealth management practices, and finance
                  companies using web development for better performance and compliance — including secure client
                  portals, calculators, and regulatory-ready interfaces.
                </li>
                <li>
                  <strong>Real Estate:</strong> Real estate teams, property management companies, and development firms
                  applying web development to streamline operations — including MLS-integrated listing platforms,
                  virtual tour integrations, and lead capture sites.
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
            <Link href="/web-development" className="px-6 py-3 border-2 border-primary text-primary rounded font-bold">
              View All Web Development Services
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
