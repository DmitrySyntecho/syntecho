import Link from 'next/link';
import type { Metadata } from 'next';
import { ArrowRight, MapPin, Phone, Mail } from 'lucide-react';
import { CityServiceHero } from '@/components/city/city-service-hero';

export const metadata: Metadata = {
  alternates: {
    canonical: '/ai-software-development/west-palm-beach',
  },
  title: 'AI Software Development Company in West Palm Beach | Syntecho',
  description:
    'Syntecho specializes in AI software development in West Palm Beach, offering innovative solutions tailored to your needs. Transform your business with our...',
  keywords:
    'ai software development West Palm Beach, ai software development South Florida, ai software development Boca Raton, ai software development Fort Lauderdale',
  openGraph: {
    title: 'AI SW Dev Company in West Palm Beach | Syntecho',
    description:
      'Syntecho is a trusted ai software development company in West Palm Beach, Florida. We build scalable, secure software solutions for local businesses.',
    type: 'website',
    url: 'https://www.syntecho.com/ai-software-development/west-palm-beach',
  },
};

export default function AiSoftwareDevelopmentWestPalmBeachPage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-background via-background/95 to-background">
      <CityServiceHero
        service="AI Software Development"
        serviceSlug="ai-software-development"
        city="West Palm Beach"
        citySlug="west-palm-beach"
        state="Florida"
        region="South Florida"
        h1="AI Software Development Company in West Palm Beach, FL"
        description="Syntecho provides AI software development services for businesses in West Palm Beach and throughout South Florida. We partner with local companies to build scalable, results-driven technology solutions."
        bullets={[
          'Custom AI models trained on your specific business data',
          'Intelligent process automation to eliminate manual work',
          'Natural language processing and document extraction',
          'Seamless integration with your existing software stack',
        ]}
      />
      <section className="py-24 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="prose prose-invert max-w-none mb-12 space-y-8">
            <section>
              <h2 className="text-3xl font-bold mt-8 mb-4">AI Software Development Services in South Florida</h2>
              <p className="text-foreground/70 leading-relaxed mb-4">
                Artificial intelligence is reshaping how West Palm Beach businesses operate, compete, and serve their
                customers. Syntecho designs and builds custom AI-powered software — including machine learning models,
                natural language processing tools, intelligent automation systems, and predictive analytics platforms —
                tailored to the specific needs of healthcare providers, financial services firms, and real estate
                companies across Palm Beach County. We work with proven AI frameworks and large language model
                integrations to deliver solutions that create real, measurable business value.
              </p>
              <p className="text-foreground/70 leading-relaxed mb-4">
                From AI-driven clinical decision support and fraud detection engines to property valuation models and
                automated document processing, our team builds intelligent systems that augment your team's capabilities
                and reduce manual overhead across your operations.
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
                  <strong>Proven Results:</strong> Track record of delivering scalable AI software development solutions
                  for growing businesses.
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
                  leveraging AI software development to improve operations and patient outcomes — including clinical AI
                  tools, predictive diagnostics, and intelligent patient triage systems.
                </li>
                <li>
                  <strong>Financial Services:</strong> Accounting firms, wealth management practices, and finance
                  companies using AI software development for better performance and compliance — including fraud
                  detection, risk modeling, automated reporting, and AI-driven financial insights.
                </li>
                <li>
                  <strong>Real Estate:</strong> Real estate teams, property management companies, and development firms
                  applying AI software development to streamline operations — including automated property valuations,
                  lead scoring, and market trend analysis tools.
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
                  href="/it-consulting/west-palm-beach/"
                  className="p-4 rounded-lg border border-border hover:border-primary/50 transition-colors"
                >
                  <h3 className="font-bold mb-1">IT Consulting</h3>
                  <p className="text-sm text-foreground/60">Strategic IT guidance for growing businesses</p>
                </Link>
                <Link
                  href="/enterprise-software-development/west-palm-beach/"
                  className="p-4 rounded-lg border border-border hover:border-primary/50 transition-colors"
                >
                  <h3 className="font-bold mb-1">Enterprise Software Development</h3>
                  <p className="text-sm text-foreground/60">Large-scale platforms for South Florida enterprises</p>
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
            <Link
              href="/ai-software-development"
              className="px-6 py-3 border-2 border-primary text-primary rounded font-bold"
            >
              View All AI Software Development Services
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
