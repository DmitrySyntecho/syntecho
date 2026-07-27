import Link from 'next/link';
import type { Metadata } from 'next';
import { ArrowRight } from 'lucide-react';
import { CityServiceHero } from '@/components/city/city-service-hero';

export const metadata: Metadata = {
  alternates: {
    canonical: '/ai-software-development/raleigh',
  },
  title: 'AI Software Development Company in Raleigh | Syntecho',
  description:
    'Syntecho specializes in AI software development in Raleigh, offering innovative solutions tailored to your needs. Transform your business with our expertise!',
  keywords:
    'AI software development Raleigh, AI development North Carolina, machine learning Raleigh, software development Raleigh',
  openGraph: {
    title: 'AI Software Development Company in Raleigh | Syntecho',
    description:
      'Syntecho is a trusted ai software development company in Raleigh, North Carolina. We build scalable, secure software solutions for local businesses.',
    type: 'website',
    url: 'https://www.syntecho.com/ai-software-development/raleigh',
  },
};

export default function AiSoftwareDevelopmentRaleighPage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-background via-background/95 to-background">
      <CityServiceHero
        service="AI Software Development"
        serviceSlug="ai-software-development"
        city="Raleigh"
        citySlug="raleigh"
        state="North Carolina"
        region="the Research Triangle"
        h1="AI Software Development Company in Raleigh, NC"
        description="Syntecho provides AI software development services for businesses in Raleigh and throughout the Research Triangle. We partner with local companies to build scalable, results-driven technology solutions."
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
              <h2 className="text-3xl font-bold mt-8 mb-4">AI Software Development Services for Raleigh Businesses</h2>
              <p className="text-foreground/70 leading-relaxed mb-4">
                Raleigh is home to one of the most concentrated technology and research ecosystems in the United States,
                and AI is at the center of its next phase of growth. Syntecho builds production-ready AI systems —
                including natural language processing pipelines, predictive analytics models, computer vision tools, and
                LLM-powered applications — for organizations across the Research Triangle. Whether you're a biotech
                company automating genomic analysis, a research institution processing large datasets, or an enterprise
                technology firm embedding AI into your product, we deliver solutions that work in the real world.
              </p>
              <p className="text-foreground/70 leading-relaxed mb-4">
                Our engineers combine deep machine learning expertise with software engineering discipline to build AI
                systems that are accurate, explainable, and maintainable — not just impressive demos. We handle data
                infrastructure, model training, evaluation, and production deployment end-to-end.
              </p>
            </section>

            <section>
              <h2 className="text-3xl font-bold mt-8 mb-4">Why Raleigh Businesses Choose Syntecho</h2>
              <ul className="list-disc pl-6 space-y-2 text-foreground/70">
                <li>
                  <strong>Industry Expertise:</strong> Hands-on experience building AI solutions for biotech, research,
                  and enterprise technology organizations in the Research Triangle.
                </li>
                <li>
                  <strong>Custom Solutions:</strong> AI systems built around your data, your domain, and your specific
                  business problem — not generic models.
                </li>
                <li>
                  <strong>Proven Track Record:</strong> Successful delivery of complex AI projects for organizations in
                  regulated and competitive industries.
                </li>
                <li>
                  <strong>Full Ownership:</strong> All models, pipelines, and code are fully owned by you with complete
                  transparency into how systems work.
                </li>
                <li>
                  <strong>Dedicated Support:</strong> Ongoing model monitoring, retraining support, and engineering
                  partnership after deployment.
                </li>
              </ul>
            </section>

            <section>
              <h2 className="text-3xl font-bold mt-8 mb-4">Industries We Serve in Raleigh</h2>
              <ul className="list-disc pl-6 space-y-3 text-foreground/70">
                <li>
                  <strong>Biotech:</strong> Biotechnology and life sciences companies applying AI to drug discovery,
                  genomics analysis, clinical data interpretation, and research automation across the Triangle's
                  thriving life sciences corridor.
                </li>
                <li>
                  <strong>Research Institutions:</strong> Universities and research organizations leveraging machine
                  learning to accelerate data analysis, automate literature review, and extract insights from complex
                  experimental datasets.
                </li>
                <li>
                  <strong>Enterprise Technology:</strong> Software companies and large technology firms in Raleigh
                  embedding AI capabilities into products, automating internal operations, and building next-generation
                  intelligent applications.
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
                  href="/data-analytics/raleigh/"
                  className="p-4 rounded-lg border border-border hover:border-primary/50 transition-colors"
                >
                  <h3 className="font-bold mb-1">Data Analytics</h3>
                  <p className="text-sm text-foreground/60">Business intelligence and reporting solutions</p>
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
                    Yes. Syntecho provides AI software development services to businesses throughout Raleigh and the
                    surrounding Research Triangle area, including Durham and Chapel Hill. We work remotely and on-site
                    depending on your needs.
                  </p>
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-2">How do I get started?</h3>
                  <p className="text-foreground/70">
                    Schedule a free consultation using the button below. We'll assess your data, discuss your AI goals,
                    and outline a realistic roadmap for building and deploying intelligent systems in your organization.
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
