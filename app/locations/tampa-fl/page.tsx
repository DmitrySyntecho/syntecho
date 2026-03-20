import Link from 'next/link'
import type { Metadata } from 'next'
import { MapPin, Building2, Users, TrendingUp, Shield, Zap, ArrowRight, CheckCircle2, DollarSign, BarChart3 } from 'lucide-react'
import { FadeIn } from '@/components/fade-in'

export const metadata: Metadata = {
  title: 'Custom Software Development Company in Tampa, FL | Syntecho',
  description: 'Custom software development for Tampa businesses — insurance, maritime, manufacturing, and logistics. We build scalable applications that drive efficiency and growth.',
  keywords: 'custom software development Tampa, software developer Tampa, software company Tampa FL, Tampa businesses software, Tampa-based software development, software development services Tampa',
  openGraph: {
    title: 'Custom Software Development in Tampa, FL | Syntecho',
    description: 'Local custom software development for Tampa companies — insurance, maritime, manufacturing, and logistics industries.',
    type: 'website',
    url: 'https://syntecho.com/locations/tampa-fl',
  },
}

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'Why work with a local custom software company in Tampa?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Tampa's economy runs on insurance, maritime shipping, manufacturing, and logistics — industries with complex, specialized needs. A local Tampa software development company understands these industry workflows, compliance requirements (insurance regulations, maritime protocols, logistics standards), and the competitive challenges unique to our region. We work alongside your team, understand your market, and build software that accelerates growth.',
      },
    },
    {
      '@type': 'Question',
      name: 'What types of software do Tampa businesses need?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Tampa insurance companies need policy management, underwriting, claims automation, and client portals. Maritime and logistics businesses need fleet tracking, shipment coordination, documentation systems, and customs integration. Manufacturers need production scheduling, inventory management, and supplier integration. Each industry has unique workflows that generic software can\'t address. Custom software is built for your specific business model and regulatory environment.',
      },
    },
    {
      '@type': 'Question',
      name: 'How does custom software help Tampa companies reduce costs?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Custom software automates manual workflows that cost time and money. Insurance companies reduce claim processing time, improve underwriting accuracy, and catch fraud faster. Logistics and maritime businesses optimize routes, reduce shipping delays, and improve visibility. Manufacturers cut production downtime and inventory waste. The ROI is typically realized within 6–12 months as manual work decreases and operational efficiency increases.',
      },
    },
    {
      '@type': 'Question',
      name: 'What systems can you integrate with for Tampa businesses?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'We integrate with insurance platforms (carrier systems, underwriting engines), shipping and logistics systems (TMS, ERP), manufacturing systems (MES, production planning), accounting software, compliance platforms, and APIs. Tampa-based companies often run on legacy systems that don\'t communicate — we build integrations that connect them, eliminating data silos and manual entry.',
      },
    },
    {
      '@type': 'Question',
      name: 'How long does a custom software project take for a Tampa company?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Most Tampa software projects run 3–6 months depending on scope and complexity. We start with discovery to understand your workflows and requirements, design the architecture, build in iterative sprints with your feedback, and support launch. Compliance-heavy projects (insurance, maritime) may take longer due to regulatory requirements and testing. We maintain clear timelines and keep you informed throughout.',
      },
    },
    {
      '@type': 'Question',
      name: 'Do you have experience with regulated industries like insurance and maritime?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes. We\'ve built software for Tampa insurance companies that meets regulatory requirements, handles sensitive underwriting data securely, and integrates with carrier systems. We understand maritime regulations, documentation standards, and customs requirements. We design systems with compliance built-in from the start — it\'s not an afterthought. Regulated industries need a partner who understands the constraints and builds accordingly.',
      },
    },
  ],
}

const problems = [
  {
    icon: DollarSign,
    title: 'Manual Processes Cost Money and Slow Growth',
    description: 'Insurance underwriting, claims processing, policy management — still done by hand in many Tampa companies. This costs time and introduces errors.',
  },
  {
    icon: Users,
    title: 'Visibility Is Broken Across Systems',
    description: 'Shipping data in one system, inventory in another, customer info scattered across tools. Real-time visibility is impossible.',
  },
  {
    icon: BarChart3,
    title: 'Compliance and Audit Trails Are Difficult',
    description: 'Insurance and maritime regulations require detailed documentation. Manual processes create audit risk and compliance headaches.',
  },
  {
    icon: Shield,
    title: 'Data Security Gets Overlooked',
    description: 'Sensitive business data — customer info, shipping details, underwriting records — needs to be protected. Legacy systems often have security gaps.',
  },
  {
    icon: Zap,
    title: 'Scaling Operations Requires Rethinking Workflows',
    description: 'As your Tampa company grows, manual processes become bottlenecks. You can\'t hire your way out of this — you need better systems.',
  },
  {
    icon: TrendingUp,
    title: 'Competitive Disadvantage',
    description: 'Competitors with modern, automated systems move faster and serve customers better. Staying with legacy processes puts you at risk.',
  },
]

const solutions = [
  {
    title: 'Insurance Management Systems',
    description: 'Policy management, underwriting workflows, claims automation, document management, and client portals built for Tampa insurance agencies and brokers.',
  },
  {
    title: 'Logistics and Fleet Management',
    description: 'Shipment tracking, fleet optimization, route planning, driver management, and customs documentation for Tampa logistics, shipping, and transportation companies.',
  },
  {
    title: 'Manufacturing Operations Systems',
    description: 'Production scheduling, inventory management, quality control, supplier management, and plant floor visibility for Tampa manufacturers.',
  },
  {
    title: 'Compliance and Documentation',
    description: 'Audit trails, compliance reporting, documentation management, and regulatory workflows built for regulated Tampa industries.',
  },
  {
    title: 'Business Automation and Integration',
    description: 'Workflow automation, API integrations, and system connections that eliminate manual work and data silos across your organization.',
  },
  {
    title: 'Real-Time Dashboards and Analytics',
    description: 'Unified visibility into operations, sales, shipments, production, and finances with real-time dashboards and reporting.',
  },
]

export default function TampaPage() {
  return (
    <main className="bg-background">
      {/* Hero Section */}
      <section className="py-24 px-4 md:px-6 lg:px-8 bg-gradient-to-br from-primary/5 via-background to-background">
        <div className="max-w-4xl mx-auto">
          <FadeIn>
            <div className="flex items-center gap-2 mb-4 text-primary">
              <MapPin size={20} />
              <span className="text-sm font-semibold uppercase tracking-wider">Tampa, Florida</span>
            </div>
            <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-6 text-balance leading-tight">
              Custom Software Development for Tampa Businesses
            </h1>
            <p className="text-xl text-foreground/70 mb-8 text-balance leading-relaxed max-w-2xl">
              Software built for Tampa's insurance, maritime, manufacturing, and logistics industries. Automate operations. Reduce costs. Compete smarter.
            </p>
            <Link href="/qualify?type=location-inquiry" className="inline-flex items-center gap-2 px-8 py-4 bg-primary text-primary-foreground font-semibold rounded-lg hover:bg-primary/90 transition-all duration-200">
              Get Free Estimate <ArrowRight size={20} />
            </Link>
          </FadeIn>
        </div>
      </section>

      {/* Problems Section */}
      <section className="py-24 px-4 md:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <FadeIn>
            <h2 className="text-4xl font-bold text-foreground mb-4 text-balance">Challenges Tampa Businesses Face</h2>
            <p className="text-lg text-foreground/60 mb-12">Tampa's insurance, maritime, manufacturing, and logistics companies struggle with outdated systems and manual processes.</p>
          </FadeIn>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {problems.map((problem, i) => (
              <FadeIn key={i} delay={i * 50}>
                <div className="flex gap-4">
                  <div className="flex-shrink-0 p-3 rounded-lg bg-primary/10">
                    <problem.icon size={24} className="text-primary" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-foreground mb-2">{problem.title}</h3>
                    <p className="text-foreground/60">{problem.description}</p>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Why Tampa Matters */}
      <section className="py-24 px-4 md:px-6 lg:px-8 bg-muted/30">
        <div className="max-w-4xl mx-auto">
          <FadeIn>
            <h2 className="text-4xl font-bold text-foreground mb-6 text-balance">Why Custom Software Matters for Tampa's Industries</h2>
            <div className="space-y-6 text-lg text-foreground/70 leading-relaxed">
              <p>
                Tampa's economic backbone is built on specialized industries — insurance, maritime and shipping, manufacturing, and logistics. These industries have workflows and compliance requirements that generic software can't handle. An insurance underwriting process isn't the same as fleet management, which isn't the same as production scheduling. Each needs custom solutions.
              </p>
              <p>
                We're a local Tampa software development company with deep expertise in these industries. We understand insurance regulations, maritime documentation standards, manufacturing best practices, and logistics complexity. We build software that solves real Tampa business problems, improves profitability, and gives your company a competitive edge.
              </p>
              <p>
                Working with a local partner means face-to-face communication, understanding your market, and software built for how Tampa businesses actually operate. We're not a distant vendor — we're in your community and invested in your success.
              </p>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Solutions */}
      <section className="py-24 px-4 md:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <FadeIn>
            <h2 className="text-4xl font-bold text-foreground mb-4 text-balance">Custom Software Solutions for Tampa Companies</h2>
            <p className="text-lg text-foreground/60 mb-12">Industry-specific software that drives efficiency and growth.</p>
          </FadeIn>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {solutions.map((solution, i) => (
              <FadeIn key={i} delay={i * 50}>
                <div className="p-6 rounded-lg border border-border/50 hover:border-primary/30 hover:bg-primary/5 transition-all">
                  <h3 className="text-xl font-semibold text-foreground mb-3">{solution.title}</h3>
                  <p className="text-foreground/60">{solution.description}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Services Links */}
      <section className="py-24 px-4 md:px-6 lg:px-8 bg-muted/30">
        <div className="max-w-4xl mx-auto">
          <FadeIn>
            <h2 className="text-4xl font-bold text-foreground mb-12 text-balance">Our Core Capabilities</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Link href="/services/custom-software-development-services" className="p-6 rounded-lg border border-border/50 hover:border-primary hover:bg-primary/5 transition-all group">
                <div className="flex items-start justify-between mb-3">
                  <h3 className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors">Custom Software Development</h3>
                  <ArrowRight size={20} className="text-foreground/40 group-hover:text-primary transition-colors" />
                </div>
                <p className="text-foreground/60">Industry-specific systems and operational software built for Tampa's unique business needs.</p>
              </Link>
              <Link href="/services/api-integration-services" className="p-6 rounded-lg border border-border/50 hover:border-primary hover:bg-primary/5 transition-all group">
                <div className="flex items-start justify-between mb-3">
                  <h3 className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors">System Integration</h3>
                  <ArrowRight size={20} className="text-foreground/40 group-hover:text-primary transition-colors" />
                </div>
                <p className="text-foreground/60">Connect insurance platforms, logistics systems, and legacy tools into unified workflows.</p>
              </Link>
              <Link href="/services/portal-development-services" className="p-6 rounded-lg border border-border/50 hover:border-primary hover:bg-primary/5 transition-all group">
                <div className="flex items-start justify-between mb-3">
                  <h3 className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors">Real-Time Dashboards</h3>
                  <ArrowRight size={20} className="text-foreground/40 group-hover:text-primary transition-colors" />
                </div>
                <p className="text-foreground/60">Visibility into operations, shipments, claims, and production with real-time dashboards.</p>
              </Link>
              <Link href="/services/ai-automation-services" className="p-6 rounded-lg border border-border/50 hover:border-primary hover:bg-primary/5 transition-all group">
                <div className="flex items-start justify-between mb-3">
                  <h3 className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors">Workflow Automation</h3>
                  <ArrowRight size={20} className="text-foreground/40 group-hover:text-primary transition-colors" />
                </div>
                <p className="text-foreground/60">Automate insurance underwriting, claims, route optimization, and production scheduling.</p>
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-24 px-4 md:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <FadeIn>
            <h2 className="text-4xl font-bold text-foreground mb-12 text-balance">Frequently Asked Questions</h2>
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
          </FadeIn>
          <div className="space-y-6">
            {faqSchema.mainEntity.map((item: any, i: number) => (
              <FadeIn key={i} delay={i * 50}>
                <div className="border border-border/50 rounded-lg p-6 hover:border-primary/30 transition-colors">
                  <h3 className="text-lg font-semibold text-foreground mb-3 flex items-start gap-3">
                    <CheckCircle2 size={20} className="text-primary flex-shrink-0 mt-1" />
                    {item.name}
                  </h3>
                  <p className="text-foreground/70 ml-8 leading-relaxed">{item.acceptedAnswer.text}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-4 md:px-6 lg:px-8 bg-gradient-to-br from-primary/5 via-primary/2 to-background">
        <div className="max-w-4xl mx-auto text-center">
          <FadeIn>
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6 text-balance">Ready to Modernize Your Tampa Business?</h2>
            <p className="text-xl text-foreground/70 mb-8 text-balance max-w-2xl mx-auto">
              Let's discuss how custom software can automate your workflows, reduce costs, and give you a competitive advantage in your industry.
            </p>
            <Link href="/qualify?type=location-inquiry" className="inline-flex items-center gap-2 px-8 py-4 bg-primary text-primary-foreground font-semibold rounded-lg hover:bg-primary/90 transition-all duration-200">
              Schedule Free Consultation <ArrowRight size={20} />
            </Link>
          </FadeIn>
        </div>
      </section>
    </main>
  )
}
