import Link from 'next/link';
import type { Metadata } from 'next';
import { ArrowRight } from 'lucide-react';
import { CityServiceHero } from '@/components/city/city-service-hero';

export const metadata: Metadata = {
  alternates: {
    canonical: '/ai-software-development/tampa',
  },
  title: 'AI Software Development Company in Tampa | Syntecho',
  description:
    'Syntecho specializes in AI software development in Tampa, offering innovative solutions tailored to your needs. Transform your business with our expertise!',
  keywords: 'ai software development Tampa, ai software development FL, software development Tampa',
  openGraph: {
    title: 'AI Software Development Company in Tampa | Syntecho',
    description:
      'Syntecho is a trusted ai software development company in Tampa, Florida. We build scalable, secure software solutions for local businesses.',
    type: 'website',
    url: 'https://www.syntecho.com/ai-software-development/tampa',
  },
};

export default function AISoftwareDevelopmentTampaPage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-background via-background/95 to-background">
      <CityServiceHero
        service="AI Software Development"
        serviceSlug="ai-software-development"
        city="Tampa"
        citySlug="tampa"
        state="Florida"
        region="the Tampa Bay Area"
        h1="AI Software Development Company in Tampa, FL"
        description="Syntecho provides AI software development services for businesses in Tampa and throughout the Tampa Bay Area. We partner with local companies to build scalable, results-driven technology solutions."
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
              <h2 className="text-3xl font-bold mt-8 mb-4">AI Software Development Services for Tampa Businesses</h2>
              <p className="text-foreground/70 leading-relaxed mb-4">
                Tampa is home to growing companies across finance, cybersecurity, and logistics. Syntecho specializes in
                custom AI software that addresses the unique challenges of these industries — from fraud detection
                models and algorithmic risk assessment for financial institutions, to AI-powered threat intelligence and
                anomaly detection for cybersecurity firms, to predictive routing optimization and demand forecasting for
                logistics operators.
              </p>
              <p className="text-foreground/70 leading-relaxed mb-4">
                We build production-grade AI systems using machine learning, NLP, and computer vision, integrated into
                your existing workflows and meeting the strict compliance standards Tampa's regulated industries
                require.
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
                  <strong>Custom Solutions:</strong> We build AI software development solutions engineered specifically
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
                  <strong>Finance:</strong> Banks, investment firms, and fintech companies using AI to automate credit
                  decisioning, detect fraudulent transactions in real time, personalize financial advice, and generate
                  regulatory reports from unstructured data.
                </li>
                <li>
                  <strong>Cybersecurity:</strong> Security companies and MSSPs leveraging AI to power real-time threat
                  detection, automate incident triage, correlate signals across large datasets, and reduce analyst
                  workload through intelligent automation.
                </li>
                <li>
                  <strong>Logistics:</strong> Freight and supply chain businesses applying AI to optimize delivery
                  routes, predict shipment delays, automate load matching, and improve inventory forecasting accuracy
                  across complex distribution networks.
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
                  href="/mobile-app-development/tampa/"
                  className="p-4 rounded-lg border border-border hover:border-primary/50 transition-colors"
                >
                  <h3 className="font-bold mb-1">Mobile App Development</h3>
                  <p className="text-sm text-foreground/60">iOS & Android apps for the Tampa Bay area</p>
                </Link>
                <Link
                  href="/it-consulting/tampa/"
                  className="p-4 rounded-lg border border-border hover:border-primary/50 transition-colors"
                >
                  <h3 className="font-bold mb-1">IT Consulting</h3>
                  <p className="text-sm text-foreground/60">Strategic IT guidance for growing businesses</p>
                </Link>
                <Link
                  href="/data-analytics/tampa/"
                  className="p-4 rounded-lg border border-border hover:border-primary/50 transition-colors"
                >
                  <h3 className="font-bold mb-1">Data Analytics</h3>
                  <p className="text-sm text-foreground/60">Business intelligence and reporting</p>
                </Link>
                <Link
                  href="/it-security-services/tampa/"
                  className="p-4 rounded-lg border border-border hover:border-primary/50 transition-colors"
                >
                  <h3 className="font-bold mb-1">IT Security Services</h3>
                  <p className="text-sm text-foreground/60">Cybersecurity for Tampa businesses</p>
                </Link>
              </div>
            </section>

            <section>
              <h2 className="text-3xl font-bold mt-8 mb-4">Frequently Asked Questions</h2>
              <div className="space-y-6">
                <div>
                  <h3 className="font-bold text-lg mb-2">Do you serve businesses in Tampa?</h3>
                  <p className="text-foreground/70">
                    Yes. Syntecho provides AI software development services to businesses throughout Tampa and the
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
