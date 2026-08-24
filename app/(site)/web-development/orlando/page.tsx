import Link from 'next/link';
import type { Metadata } from 'next';
import { ArrowRight } from 'lucide-react';
import { CityServiceHero } from '@/components/city/city-service-hero';

export const metadata: Metadata = {
  alternates: {
    canonical: '/web-development/orlando',
  },
  title: 'Web Development Company in Orlando | Syntecho',
  description:
    'Elevate your online presence with our expert web development company in Orlando, focused on creating scalable digital products that drive success',
  keywords: 'web development Orlando, web development FL, software development Orlando',
  openGraph: {
    title: 'Web Development Company in Orlando | Syntecho',
    description:
      'Syntecho is a trusted web development company in Orlando, Florida. We build scalable, secure software solutions for local businesses.',
    type: 'website',
    url: 'https://www.syntecho.com/web-development/orlando',
  },
};

export default function WebDevelopmentOrlandoPage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-background via-background/95 to-background">
      <CityServiceHero
        service="Web Development"
        serviceSlug="web-development"
        city="Orlando"
        citySlug="orlando"
        state="Florida"
        region="Central Florida"
        h1="Web Development Company in Orlando, FL for Scalable Digital Products"
        description="Syntecho provides web development services for businesses in Orlando and throughout Central Florida. We partner with local companies to build scalable, results-driven technology solutions."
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
              <h2 className="text-3xl font-bold mt-8 mb-4">Web Development Services for Orlando Businesses</h2>
              <p className="text-foreground/70 leading-relaxed mb-4">
                Orlando is home to growing companies across tourism, hospitality, and simulation technology. Syntecho
                specializes in building custom websites and web applications tailored to the unique demands of these
                industries — from guest-facing booking portals and ticketing platforms to immersive simulation
                interfaces and enterprise hospitality management systems.
              </p>
              <p className="text-foreground/70 leading-relaxed mb-4">
                We use modern technology stacks including React, Next.js, and Node.js to deliver fast, secure, and
                conversion-focused web experiences that meet the high standards of Orlando's competitive market.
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
                  <strong>Custom Solutions:</strong> We build web development solutions engineered specifically for your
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
                  <strong>Tourism:</strong> Attractions, tour operators, and destination management companies leveraging
                  web development to drive bookings, showcase experiences, and engage global visitors with fast,
                  multilingual web platforms.
                </li>
                <li>
                  <strong>Hospitality:</strong> Hotels, resorts, and event venues using web development to streamline
                  reservations, enable direct booking, and deliver seamless guest experiences online.
                </li>
                <li>
                  <strong>Simulation Technology:</strong> Defense contractors, training firms, and immersive experience
                  companies applying web development to build interactive front-ends, real-time dashboards, and data
                  visualization tools for complex simulation systems.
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
                  href="/mobile-app-development/orlando/"
                  className="p-4 rounded-lg border border-border hover:border-primary/50 transition-colors"
                >
                  <h3 className="font-bold mb-1">Mobile App Development</h3>
                  <p className="text-sm text-foreground/60">iOS & Android apps for Central Florida</p>
                </Link>
                <Link
                  href="/ai-software-development/orlando/"
                  className="p-4 rounded-lg border border-border hover:border-primary/50 transition-colors"
                >
                  <h3 className="font-bold mb-1">AI Software Development</h3>
                  <p className="text-sm text-foreground/60">AI-powered solutions for Orlando businesses</p>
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
              </div>
            </section>

            <section>
              <h2 className="text-3xl font-bold mt-8 mb-4">Frequently Asked Questions</h2>
              <div className="space-y-6">
                <div>
                  <h3 className="font-bold text-lg mb-2">Do you serve businesses in Orlando?</h3>
                  <p className="text-foreground/70">
                    Yes. Syntecho provides web development services to businesses throughout Orlando and the surrounding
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
            <Link href="/web-development" className="px-6 py-3 border-2 border-primary text-primary rounded font-bold">
              View All Web Development Services
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
