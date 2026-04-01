import Link from 'next/link'
import type { Metadata } from 'next'
import { Code, ArrowRight, Layers, Zap, TrendingUp, Shield, CheckCircle2, AlertCircle, BarChart3, Clock, Users, Workflow, Database } from 'lucide-react'
import { FadeIn } from '@/components/fade-in'
import { EstimatorTeaser } from '@/components/estimator/estimator-teaser'

export const metadata: Metadata = {
  alternates: {
    canonical: 'https://syntecho.com/services/custom-software-development-services/',
  },
  title: 'Custom Software Development Services | Enterprise Solutions | Syntecho',
  description: 'Strategic custom software development for companies outgrowing off-the-shelf tools. We build operational systems, internal tools, and platforms that work exactly how your business works.',
  keywords: 'custom software development, custom software development services, custom software development company, bespoke software development, enterprise software development, business software development, custom business software, software development services',
  openGraph: {
    title: 'Custom Software Development Services for Enterprise Growth | Syntecho',
    description: 'Build strategic custom software systems that give you competitive advantage. From operational platforms to specialized business systems.',
    type: 'website',
  },
}

const problemsSolved = [
  {
    icon: AlertCircle,
    title: 'Off-the-Shelf Tools Don\'t Fit Your Operations',
    description: 'Generic platforms force compromises. You either bend your business to fit the software or accept manual workarounds.',
  },
  {
    icon: Users,
    title: 'Fragmented System Architecture',
    description: 'Your tech stack is a collection of disconnected tools. Data silos, manual handoffs, and no unified operational visibility.',
  },
  {
    icon: Database,
    title: 'Data and Workflow Chaos',
    description: 'Information lives in multiple systems with inconsistent versions. Teams work around disconnects with spreadsheets and email.',
  },
  {
    icon: Clock,
    title: 'Scaling Hits a Ceiling',
    description: 'Manual processes break as you grow. Generic platforms become liabilities rather than assets.',
  },
  {
    icon: TrendingUp,
    title: 'Competitive Disadvantage',
    description: 'Competitors running on optimized custom systems move faster than you on generic platforms.',
  },
  {
    icon: BarChart3,
    title: 'Limited Visibility and Control',
    description: 'You lack unified dashboards, operational control, and real-time visibility into what\'s happening across your business.',
  },
]

const softwareTypes = [
  {
    icon: Workflow,
    title: 'Operational Platform Architecture',
    description: 'Strategic custom software systems that serve as your operational hub. Multiple teams, connected workflows, unified data model.',
  },
  {
    icon: CheckCircle2,
    title: 'Enterprise Workflow Systems',
    description: 'Complex software managing multiple departments, workflows, approvals, and integrations across your entire organization.',
  },
  {
    icon: Users,
    title: 'Multi-Tenant Business Applications',
    description: 'Scalable platforms serving your internal teams, customers, vendors, and partners. Security, role management, and customization built in.',
  },
  {
    icon: Database,
    title: 'Data Management Platforms',
    description: 'Systems for data ingestion, transformation, storage, and reporting. Real-time synchronization and unified data access.',
  },
  {
    icon: BarChart3,
    title: 'Executive and Operational Dashboards',
    description: 'Strategic reporting and analytics platforms pulling from multiple systems. KPI tracking, forecasting, and real-time business intelligence.',
  },
  {
    icon: Code,
    title: 'API and Integration Platforms',
    description: 'Middleware solutions connecting your entire technology stack. APIs, webhooks, and real-time data synchronization.',
  },
  {
    icon: Zap,
    title: 'Automation and Workflow Engines',
    description: 'Systems that automate complex business processes. Rules engines, AI-driven workflows, and event-driven architecture.',
  },
  {
    icon: TrendingUp,
    title: 'Industry-Specific Solutions',
    description: 'Custom software engineered for your specific industry, compliance requirements, and operational model.',
  },
]

const benefits = [
  'Software engineered around your exact business model—not forced into generic boxes',
  'Competitive advantage through technology only you control',
  'Full ownership of code and data—no vendor lock-in or licensing constraints',
  'Systems that scale with your growth without expensive replacements',
  'Unified operational visibility and control across all systems',
  'Seamless integration with your existing technology stack',
]

const faqs = [
  {
    question: 'What is custom software development?',
    answer: 'Custom software development involves designing and building strategic software systems specifically engineered for your business model, operations, and growth trajectory. Unlike off-the-shelf platforms, custom software is built around your exact workflows, your unique value proposition, your data model, and your competitive needs. This delivers operational excellence, scalability, and sustainable competitive advantage.',
  },
  {
    question: 'What\'s the difference between custom software development and custom application development?',
    answer: 'Custom applications typically address specific workflows or user groups—like a portal or approval system. Custom software development is broader strategic work—building foundational operational systems, platforms, or architectural redesigns. Custom software often powers multiple applications and serves as your technology foundation.',
  },
  {
    question: 'When should we invest in custom software instead of using off-the-shelf?',
    answer: 'Consider custom software when: (1) your operations are unique or specialized, (2) generic platforms force expensive compromises, (3) you\'re experiencing growth that outpaces platform capabilities, (4) competitive advantage depends on operational technology, (5) you have complex integration and data needs. See our <Link href="/comparisons/custom-software-vs-saas" className="text-primary hover:underline">Custom Software vs. SaaS comparison</Link> for detailed analysis.',
  },
  {
    question: 'How long does custom software development take?',
    answer: 'Timeline depends on scope and complexity. Strategic software might take 6-18 months for enterprise systems. We typically build in phases—core MVP in 3-6 months, then expanded features based on real usage. You get operational value quickly while we build long-term capabilities.',
  },
  {
    question: 'What about the cost of custom software?',
    answer: 'Custom software is an investment, not an expense. Initial build costs are higher than licensing generic tools, but you avoid ongoing per-seat fees, licensing costs, and the hidden costs of workarounds and manual processes. Most clients see ROI within 12–24 months through operational efficiency, reduced manual work, and improved visibility. Check our <Link href="/resources/custom-software-development-cost" className="text-primary hover:underline">detailed cost breakdown</Link> for more information.',
  },
  {
    question: 'Can custom software integrate with our existing platforms?',
    answer: 'Absolutely. Custom software should be the centerpiece of your technology ecosystem, not isolated. We build with deep integration into Salesforce, NetSuite, Odoo, QuickBooks, custom systems, and industry-specific platforms. Your new software coordinates and optimizes across your entire stack.',
  },
]

const relatedServices = [
  { title: 'Sales Automation System', href: '/solutions/sales-automation-system' },
  { title: 'Operations Management System', href: '/solutions/operations-management-system' },
  { title: 'Custom Application Development', href: '/services/custom-application-development' },
  { title: 'Software Development Consulting', href: '/services/software-development-consulting' },
  { title: 'Portal Development Services', href: '/services/portal-development-services' },
  { title: 'API Integration Services', href: '/services/api-integration-services' },
  { title: 'Odoo Consulting', href: '/services/odoo-consulting' },
  { title: 'AI Automation Services', href: '/services/ai-automation-services' },
]

export default function CustomSoftwareDevelopment() {
  return (
    <>
      <script type="application/ld+json">
        {JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'Service',
          name: 'Custom Software Development Services',
          description: 'Strategic custom software development for enterprise growth and competitive advantage',
          provider: {
            '@type': 'Organization',
            name: 'Syntecho',
          },
        })}
      </script>

      <main className="min-h-screen bg-gradient-to-b from-background via-background/95 to-background">
        {/* Hero Section */}
        <section className="relative pt-32 pb-24 px-4 md:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <FadeIn>
              <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-6 text-balance leading-tight">
                Custom Software Development Services for Enterprise Growth
              </h1>
            </FadeIn>

            <FadeIn delay={0.1}>
              <p className="text-xl text-foreground/70 max-w-3xl mb-8 text-balance leading-relaxed">
                Strategic custom software systems engineered around your business model, operations, and competitive needs. Build the technology foundation that powers your growth.
              </p>
            </FadeIn>

            <FadeIn delay={0.2} className="flex flex-col sm:flex-row gap-4 mb-12">
              <Link href="/qualify?type=software-consulting" className="inline-flex items-center justify-center px-8 py-4 bg-primary text-primary-foreground font-semibold rounded-lg hover:bg-primary/90 transition-all duration-200">
                Book a Strategy Call
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
              <Link href="#form" className="inline-flex items-center justify-center px-8 py-4 border-2 border-primary text-primary font-semibold rounded-lg hover:bg-primary/5 transition-all duration-200">
                Discuss Your Needs
              </Link>
            </FadeIn>

            <FadeIn delay={0.25} className="text-sm text-foreground/60">
              Based in <Link href="/locations/custom-software-development-west-palm-beach" className="text-primary hover:underline">West Palm Beach</Link>, we serve businesses across South Florida and beyond.
            </FadeIn>

            <FadeIn delay={0.3}>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {[
                  'Strategic technology that powers competitive advantage',
                  'Operational systems built around your business model',
                  'Full ownership and control of your technology',
                  'Scalable architecture for sustainable growth',
                  'Seamless integration across your entire tech stack',
                ].map((point, i) => (
                  <div key={i} className="flex items-start gap-3 text-sm">
                    <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                    <span className="text-foreground/80">{point}</span>
                  </div>
                ))}
              </div>
            </FadeIn>
          </div>
        </section>

        {/* Problems Solved Section */}
        <section className="py-24 px-4 md:px-6 lg:px-8 border-t border-border/30">
          <div className="max-w-6xl mx-auto">
            <FadeIn>
              <h2 className="text-4xl font-bold text-foreground mb-12 text-balance">Problems We Solve with Custom Software</h2>
            </FadeIn>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {problemsSolved.map((problem, i) => (
                <FadeIn key={i} delay={i * 0.05}>
                  <div className="p-6 rounded-lg border border-border/50 bg-card/30 backdrop-blur hover:border-primary/30 transition-colors">
                    <problem.icon className="h-8 w-8 text-primary mb-4" />
                    <h3 className="text-lg font-semibold text-foreground mb-3">{problem.title}</h3>
                    <p className="text-foreground/70 text-sm leading-relaxed">{problem.description}</p>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </section>

        {/* Software Types Section */}
        <section className="py-24 px-4 md:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <FadeIn>
              <h2 className="text-4xl font-bold text-foreground mb-4 text-balance">Types of Custom Software We Build</h2>
              <p className="text-lg text-foreground/60 mb-12 max-w-3xl">From operational platforms to specialized business systems, we engineer software for every layer of your technology stack.</p>
            </FadeIn>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {softwareTypes.map((type, i) => (
                <FadeIn key={i} delay={i * 0.05}>
                  <div className="p-6 rounded-lg border border-border/50 bg-card/30 backdrop-blur hover:border-primary/30 transition-colors h-full">
                    <type.icon className="h-8 w-8 text-primary mb-4" />
                    <h3 className="text-lg font-semibold text-foreground mb-3">{type.title}</h3>
                    <p className="text-foreground/70 text-sm leading-relaxed">{type.description}</p>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </section>

        {/* Benefits Section */}
        <section className="py-24 px-4 md:px-6 lg:px-8 border-t border-border/30">
          <div className="max-w-4xl mx-auto">
            <FadeIn>
              <h2 className="text-4xl font-bold text-foreground mb-12 text-balance">Benefits of Strategic Custom Software</h2>
            </FadeIn>

            <div className="space-y-4">
              {benefits.map((benefit, i) => (
                <FadeIn key={i} delay={i * 0.05}>
                  <div className="flex gap-4 p-4 rounded-lg border border-primary/20 bg-primary/5">
                    <CheckCircle2 className="h-6 w-6 text-primary flex-shrink-0 mt-0.5" />
                    <p className="text-foreground/80 text-lg">{benefit}</p>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </section>

        {/* Our Approach Section */}
        <section className="py-24 px-4 md:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <FadeIn>
              <h2 className="text-4xl font-bold text-foreground mb-12 text-balance">Our Custom Software Development Approach</h2>
            </FadeIn>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                { step: 'Strategy & Discovery', desc: 'Deep dive into your business model, growth plans, competitive landscape, and technology needs.' },
                { step: 'Architecture Design', desc: 'Design systems architecture, data models, integration patterns, and scalability strategy.' },
                { step: 'MVP & Phasing', desc: 'Build focused MVP to deliver value quickly, then expand features based on real usage.' },
                { step: 'Development & Testing', desc: 'Engineer production-grade software with rigorous testing, security, and quality assurance.' },
                { step: 'Integration & Deployment', desc: 'Connect your new software into existing systems and deploy to production with support.' },
                { step: 'Evolution & Optimization', desc: 'Monitor performance, gather feedback, and iterate based on business impact and user needs.' },
              ].map((item, i) => (
                <FadeIn key={i} delay={i * 0.05}>
                  <div className="p-6 rounded-lg border border-border/50 bg-card/30 backdrop-blur">
                    <div className="inline-flex items-center justify-center h-12 w-12 rounded-lg bg-primary/20 border border-primary/30 mb-4">
                      <span className="text-primary font-bold">{i + 1}</span>
                    </div>
                    <h3 className="text-lg font-semibold text-foreground mb-3">{item.step}</h3>
                    <p className="text-foreground/70 text-sm leading-relaxed">{item.desc}</p>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-24 px-4 md:px-6 lg:px-8 border-t border-border/30">
          <div className="max-w-4xl mx-auto">
            <FadeIn>
              <h2 className="text-4xl font-bold text-foreground mb-12 text-balance">Custom Software Development FAQs</h2>
            </FadeIn>

            <div className="space-y-6">
              {faqs.map((faq, i) => (
                <FadeIn key={i} delay={i * 0.05}>
                  <div className="p-6 rounded-lg border border-border/50 bg-card/30 backdrop-blur">
                    <h3 className="text-lg font-semibold text-foreground mb-3">{faq.question}</h3>
                    <p className="text-foreground/70 leading-relaxed">{faq.answer}</p>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </section>

        {/* Related Services Section */}
        <section className="py-24 px-4 md:px-6 lg:px-8 border-t border-border/30">
          <div className="max-w-6xl mx-auto">
            <FadeIn>
              <h2 className="text-4xl font-bold text-foreground mb-12 text-balance">Related Services</h2>
            </FadeIn>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {relatedServices.map((service, i) => (
                <FadeIn key={i} delay={i * 0.05}>
                  <Link href={service.href} className="p-4 rounded-lg border border-border/50 bg-card/30 backdrop-blur hover:border-primary/50 hover:bg-primary/5 transition-all group">
                    <span className="text-foreground/80 group-hover:text-primary transition-colors">{service.title}</span>
                    <ArrowRight className="h-4 w-4 inline ml-2 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </FadeIn>
              ))}
            </div>
          </div>
        </section>

        {/* Estimator Teaser */}
        <section className="py-12 px-4 md:px-6 lg:px-8 bg-muted/30">
          <div className="max-w-4xl mx-auto">
            <FadeIn>
              <EstimatorTeaser 
                variant="compact"
                headline="Get Your Project Estimate"
              />
            </FadeIn>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-24 px-4 md:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <FadeIn>
              <h2 className="text-4xl font-bold text-foreground mb-6 text-balance">Ready to Build Your Custom Software?</h2>
              <p className="text-xl text-foreground/70 mb-8 text-balance max-w-2xl mx-auto">
                Let's discuss your vision, growth plans, and how custom software can power your competitive advantage.
              </p>
              <Link href="/qualify?type=software-consulting" className="inline-flex items-center justify-center px-8 py-4 bg-primary text-primary-foreground font-semibold rounded-lg hover:bg-primary/90 transition-all duration-200">
                Book Your Strategy Call
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </FadeIn>
          </div>
        </section>
      </main>
    </>
  )
}
