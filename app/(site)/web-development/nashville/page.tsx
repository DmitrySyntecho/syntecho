import Link from 'next/link';
import type { Metadata } from 'next';
import { ArrowRight } from 'lucide-react';
import { CityServiceHero } from '@/components/city/city-service-hero';

export const metadata: Metadata = {
  alternates: {
    canonical: '/web-development/nashville',
  },
  title: 'Web Development Company in Nashville | Syntecho',
  description:
    'Elevate your online presence with our expert web development company in Nashville, focused on creating scalable digital products that drive success',
  keywords:
    'web development Nashville, web development Tennessee, web development Music City, software development Nashville',
  openGraph: {
    title: 'Web Development Company in Nashville | Syntecho',
    description:
      'Syntecho is a trusted web development company in Nashville, Tennessee. We build scalable, secure software solutions for local businesses.',
    type: 'website',
    url: 'https://www.syntecho.com/web-development/nashville',
  },
};

export default function WebDevelopmentNashvillePage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-background via-background/95 to-background">
      <CityServiceHero
        service="Web Development"
        serviceSlug="web-development"
        city="Nashville"
        citySlug="nashville"
        state="Tennessee"
        region="Middle Tennessee"
        h1="Web Development Company in Nashville, TN for Scalable Digital Products"
        description="Syntecho provides web development services for businesses in Nashville and throughout Middle Tennessee. We partner with local companies to build scalable, results-driven technology solutions."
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
              <h2 className="text-3xl font-bold mt-8 mb-4">Web Development Services for Nashville Businesses</h2>
              <p className="text-foreground/70 leading-relaxed mb-4">
                Nashville has evolved far beyond Music City — it's now one of the fastest-growing technology hubs in the
                Southeast, home to major healthcare IT companies, innovative music tech startups, and a booming
                logistics sector. Syntecho builds custom websites, web applications, and patient-facing portals that
                meet the specific demands of Nashville's most dynamic industries. Whether you're a healthcare company
                needing a HIPAA-compliant provider portal, a music tech platform building a royalty management system,
                or a logistics firm modernizing its operations dashboard, we deliver web solutions built to perform.
              </p>
              <p className="text-foreground/70 leading-relaxed mb-4">
                We use modern frameworks including React, Next.js, and Node.js to build fast, secure, and scalable web
                experiences tailored to Nashville's high-growth business environment. No templates, no off-the-shelf
                products — every project is engineered from scratch.
              </p>
            </section>

            <section>
              <h2 className="text-3xl font-bold mt-8 mb-4">Why Nashville Businesses Choose Syntecho</h2>
              <ul className="list-disc pl-6 space-y-2 text-foreground/70">
                <li>
                  <strong>Industry Expertise:</strong> Deep experience serving healthcare IT, music tech, and logistics
                  companies in Nashville's rapidly expanding technology sector.
                </li>
                <li>
                  <strong>Custom Solutions:</strong> Every project is tailored to your workflows, compliance
                  requirements, and business goals — never a generic template.
                </li>
                <li>
                  <strong>Proven Track Record:</strong> A consistent record of delivering high-quality web development
                  projects on time and on budget for Nashville businesses.
                </li>
                <li>
                  <strong>Full Ownership:</strong> You retain all code and intellectual property. No recurring licensing
                  fees or vendor dependencies.
                </li>
                <li>
                  <strong>Dedicated Support:</strong> Direct access to your engineering team throughout development and
                  after launch.
                </li>
              </ul>
            </section>

            <section>
              <h2 className="text-3xl font-bold mt-8 mb-4">Industries We Serve in Nashville</h2>
              <ul className="list-disc pl-6 space-y-3 text-foreground/70">
                <li>
                  <strong>Healthcare IT:</strong> Healthcare technology companies, hospital systems, and health services
                  organizations using web development to build patient portals, provider dashboards, care coordination
                  tools, and HIPAA-compliant digital health platforms across Nashville's healthcare corridor.
                </li>
                <li>
                  <strong>Music Tech:</strong> Music technology companies, streaming platforms, and artist management
                  firms building web applications for royalty tracking, rights management, fan engagement, and digital
                  distribution that serve Nashville's global music industry.
                </li>
                <li>
                  <strong>Logistics:</strong> Transportation, supply chain, and logistics companies implementing
                  web-based operations platforms, shipment tracking systems, and carrier management portals that keep
                  Nashville's busy freight and distribution networks running smoothly.
                </li>
              </ul>
            </section>

            <section>
              <h2 className="text-3xl font-bold mt-8 mb-4">Other Services in Nashville</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Link
                  href="/mobile-app-development/nashville/"
                  className="p-4 rounded-lg border border-border hover:border-primary/50 transition-colors"
                >
                  <h3 className="font-bold mb-1">Mobile App Development</h3>
                  <p className="text-sm text-foreground/60">iOS & Android apps for Nashville businesses</p>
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
              </div>
            </section>

            <section>
              <h2 className="text-3xl font-bold mt-8 mb-4">Frequently Asked Questions</h2>
              <div className="space-y-6">
                <div>
                  <h3 className="font-bold text-lg mb-2">Do you serve businesses in Nashville?</h3>
                  <p className="text-foreground/70">
                    Yes. Syntecho provides web development services to businesses throughout Nashville, Brentwood,
                    Franklin, and the broader Middle Tennessee area. We offer both remote and on-site engagement models
                    to suit your team's preferences.
                  </p>
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-2">How do I get started?</h3>
                  <p className="text-foreground/70">
                    Schedule a free consultation using the button below. We'll discuss your project requirements,
                    timeline, and goals, then provide a detailed proposal tailored to your Nashville business.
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
