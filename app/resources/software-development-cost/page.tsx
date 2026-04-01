import type { Metadata } from 'next'
import { Calculator, DollarSign, Clock, Users, Layers, Code, Workflow, BarChart3, ChevronRight } from 'lucide-react'
import Link from 'next/link'
import { SoftwareProjectEstimator } from '@/components/estimator/software-project-estimator'
import { FadeIn } from '@/components/fade-in'

export const metadata: Metadata = {
  alternates: {
    canonical: '/resources/software-development-cost',
  },
  title: 'Software Development Cost Estimator | Free Project Calculator | Syntecho',
  description: 'Get an instant estimate for your custom software development project. Answer a few questions about scope, timeline, and requirements to see budget and timeline ranges.',
  keywords: [
    'software development cost',
    'software project cost calculator',
    'custom software pricing',
    'web app development cost',
    'SaaS development cost',
    'software development budget',
    'project estimation tool',
  ],
  openGraph: {
    title: 'Free Software Development Cost Estimator | Syntecho',
    description: 'Get an instant budget and timeline estimate for your software project. No obligation, no sales pitch - just helpful numbers.',
    type: 'website',
  },
}

const costFactors = [
  {
    icon: Layers,
    title: 'Project Complexity',
    description: 'Simple CRUD apps vs. complex multi-system integrations. Architecture decisions, data models, and business logic all affect scope.',
  },
  {
    icon: Users,
    title: 'Team & Users',
    description: 'User count impacts authentication, permissions, performance optimization, and infrastructure requirements.',
  },
  {
    icon: Workflow,
    title: 'Integrations',
    description: 'Connecting to CRMs, ERPs, payment processors, or third-party APIs via our API integration services adds development time and ongoing maintenance.',
  },
  {
    icon: Clock,
    title: 'Timeline',
    description: 'Aggressive timelines may require larger teams. Longer timelines allow for more thorough planning and testing.',
  },
  {
    icon: Code,
    title: 'Features',
    description: 'Authentication, reporting, dashboards, automation, and AI capabilities each add specific development requirements.',
  },
  {
    icon: BarChart3,
    title: 'Scale & Performance',
    description: 'High-traffic applications need optimized infrastructure, caching, load balancing, and monitoring systems.',
  },
]

const faqs = [
  {
    question: 'How accurate is this estimate?',
    answer: 'This estimator provides a preliminary range based on typical projects with similar characteristics. Actual costs depend on detailed requirements discovered during our discovery phase. Think of this as a starting point for budget planning, not a final quote.',
  },
  {
    question: 'What is included in the estimate?',
    answer: 'Our estimates typically include discovery and planning, UI/UX design, development, testing, deployment, and initial support. Ongoing maintenance, hosting, and third-party service costs are quoted separately.',
  },
  {
    question: 'Why is there such a wide price range?',
    answer: 'Software projects vary significantly based on specific requirements. A "customer portal" could be a simple login page or a full-featured platform with real-time data, integrations, and advanced permissions. The range accounts for this variability.',
  },
  {
    question: 'How long does a typical project take?',
    answer: 'Smaller projects (MVPs, internal tools) typically take 6-12 weeks. Mid-size applications run 3-6 months. Enterprise systems can take 6-12+ months. We provide more specific timelines after understanding your requirements.',
  },
  {
    question: 'Do you offer fixed-price contracts?',
    answer: 'Yes, after a thorough discovery phase where we document detailed requirements. This protects both parties by ensuring clear scope before committing to a fixed price.',
  },
  {
    question: 'What happens after I get my estimate?',
    answer: 'You can schedule a free strategy call to discuss your project in detail. We will review your requirements, answer questions, and provide a more refined estimate based on your specific needs.',
  },
  {
    question: 'What types of software do you build?',
    answer: 'We build custom software across sales, operations, and AI automation — including sales automation systems, operations management platforms, client portals, business intelligence dashboards, and ERP implementations.',
  },
  {
    question: 'Should I build custom software or use SaaS?',
    answer: 'It depends on your requirements, volume, and growth trajectory. See our Custom Software vs. SaaS comparison for a detailed breakdown of when each approach makes sense.',
  },
]

export default function SoftwareDevelopmentCostPage() {
  return (
    <main className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative py-16 md:py-24 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-transparent" />
        <div className="container mx-auto px-4 relative">
          <FadeIn>
            <div className="max-w-3xl mx-auto text-center">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-6">
                <Calculator size={16} />
                <span>Free Instant Estimate</span>
              </div>
              
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6 text-balance leading-tight">
                How Much Does Custom Software Development Cost?
              </h1>
              
              <p className="text-lg md:text-xl text-foreground/70 mb-8 text-balance leading-relaxed">
                Get a personalized estimate for your <Link href="/services/custom-software-development-services" className="text-primary hover:underline">custom software project</Link> in under 2 minutes. No sales pitch, no obligation — just helpful numbers to inform your planning.
              </p>
              
              <div className="flex flex-wrap justify-center gap-6 text-sm text-foreground/60">
                <div className="flex items-center gap-2">
                  <Clock size={16} className="text-primary" />
                  <span>Takes 2 minutes</span>
                </div>
                <div className="flex items-center gap-2">
                  <DollarSign size={16} className="text-primary" />
                  <span>Free estimate</span>
                </div>
                <div className="flex items-center gap-2">
                  <Users size={16} className="text-primary" />
                  <span>No obligation</span>
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Estimator Section */}
      <section className="py-12 md:py-16">
        <div className="container mx-auto px-4">
          <FadeIn delay={0.1}>
            <div className="max-w-3xl mx-auto">
              <div className="bg-gradient-to-br from-background via-primary/5 to-background border border-primary/20 rounded-2xl p-6 md:p-8 shadow-xl shadow-primary/5">
                <SoftwareProjectEstimator mode="embedded" />
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Cost Factors Section */}
      <section className="py-16 md:py-24 bg-muted/30">
        <div className="container mx-auto px-4">
          <FadeIn>
            <div className="max-w-3xl mx-auto text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                What Affects Software Development Cost?
              </h2>
              <p className="text-lg text-foreground/70">
                Understanding these factors helps you plan realistic budgets and timelines for your project.
              </p>
            </div>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {costFactors.map((factor, index) => (
              <FadeIn key={factor.title} delay={0.05 * index}>
                <div className="bg-background border border-border rounded-xl p-6 h-full">
                  <div className="p-3 rounded-lg bg-primary/10 w-fit mb-4">
                    <factor.icon size={24} className="text-primary" />
                  </div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">{factor.title}</h3>
                  <p className="text-sm text-foreground/70">{factor.description}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Typical Ranges Section */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <FadeIn>
            <div className="max-w-3xl mx-auto text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                Typical Project Investment Ranges
              </h2>
              <p className="text-lg text-foreground/70">
                Based on hundreds of projects we have delivered. Your specific needs may vary.
              </p>
            </div>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
            {[
              { level: 'Starter', range: '$15K - $40K', timeline: '4-8 weeks', description: 'MVPs, simple internal tools, basic integrations' },
              { level: 'Growth', range: '$40K - $90K', timeline: '8-16 weeks', description: 'Full-featured apps, dashboards, moderate complexity' },
              { level: 'Strategic', range: '$90K - $200K', timeline: '4-6 months', description: 'Complex platforms, multiple integrations, custom workflows' },
              { level: 'Enterprise', range: '$200K - $500K+', timeline: '6-12 months', description: 'Large-scale systems, enterprise architecture, high compliance' },
            ].map((tier, index) => (
              <FadeIn key={tier.level} delay={0.1 * index}>
                <div className="bg-gradient-to-br from-background via-primary/5 to-background border border-primary/20 rounded-xl p-6 text-center h-full">
                  <div className="text-sm font-semibold uppercase tracking-wider text-primary mb-2">{tier.level}</div>
                  <div className="text-2xl font-bold text-foreground mb-1">{tier.range}</div>
                  <div className="text-sm text-foreground/60 mb-4">{tier.timeline}</div>
                  <p className="text-xs text-foreground/50">{tier.description}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 md:py-24 bg-muted/30">
        <div className="container mx-auto px-4">
          <FadeIn>
            <div className="max-w-3xl mx-auto text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                Frequently Asked Questions
              </h2>
              <p className="text-lg text-foreground/70">
                Common questions about software development costs and our estimation process.
              </p>
            </div>
          </FadeIn>

          <div className="max-w-3xl mx-auto space-y-4">
            {faqs.map((faq, index) => (
              <FadeIn key={index} delay={0.05 * index}>
                <details className="group bg-background border border-border rounded-xl overflow-hidden">
                  <summary className="flex items-center justify-between p-6 cursor-pointer list-none">
                    <h3 className="text-lg font-semibold text-foreground pr-4">{faq.question}</h3>
                    <ChevronRight size={20} className="text-foreground/40 group-open:rotate-90 transition-transform flex-shrink-0" />
                  </summary>
                  <div className="px-6 pb-6 pt-0">
                    <p className="text-foreground/70">{faq.answer}</p>
                  </div>
                </details>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Related Links Section */}
      <section className="py-16 md:py-20 border-t border-border/30">
        <div className="container mx-auto px-4">
          <FadeIn>
            <div className="max-w-5xl mx-auto">
              <h2 className="text-2xl font-bold text-foreground mb-8 text-center">Related Services, Solutions & Resources</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <div className="p-6 rounded-xl border border-border bg-background">
                  <h3 className="font-semibold text-foreground mb-2"><Link href="/services/custom-software-development-services" className="text-primary hover:underline">Custom Software Development</Link></h3>
                  <p className="text-sm text-foreground/70">Strategic software systems engineered around your business model and growth trajectory.</p>
                </div>
                <div className="p-6 rounded-xl border border-border bg-background">
                  <h3 className="font-semibold text-foreground mb-2"><Link href="/services/ai-automation-services" className="text-primary hover:underline">AI Automation Services</Link></h3>
                  <p className="text-sm text-foreground/70">Build AI-driven automation into your custom software to reduce manual work at scale.</p>
                </div>
                <div className="p-6 rounded-xl border border-border bg-background">
                  <h3 className="font-semibold text-foreground mb-2"><Link href="/services/api-integration-services" className="text-primary hover:underline">API Integration Services</Link></h3>
                  <p className="text-sm text-foreground/70">Connect your custom software to existing tools, ERPs, and third-party platforms.</p>
                </div>
                <div className="p-6 rounded-xl border border-border bg-background">
                  <h3 className="font-semibold text-foreground mb-2"><Link href="/solutions/sales-automation-system" className="text-primary hover:underline">Sales Automation System</Link></h3>
                  <p className="text-sm text-foreground/70">Custom revenue operations platform for pipeline management and deal acceleration.</p>
                </div>
                <div className="p-6 rounded-xl border border-border bg-background">
                  <h3 className="font-semibold text-foreground mb-2"><Link href="/solutions/operations-management-system" className="text-primary hover:underline">Operations Management System</Link></h3>
                  <p className="text-sm text-foreground/70">Custom platform for order fulfillment, scheduling, and end-to-end operations.</p>
                </div>
                <div className="p-6 rounded-xl border border-border bg-background">
                  <h3 className="font-semibold text-foreground mb-2"><Link href="/comparisons/custom-software-vs-saas" className="text-primary hover:underline">Custom Software vs. SaaS</Link></h3>
                  <p className="text-sm text-foreground/70">Not sure if custom is the right fit? Compare it to off-the-shelf SaaS products.</p>
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <FadeIn>
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                Ready to Discuss Your Project?
              </h2>
              <p className="text-lg text-foreground/70 mb-8">
                Schedule a free strategy call to get a detailed assessment and refined estimate for your specific requirements.
              </p>
              <Link
                href="/qualify"
                className="inline-flex items-center gap-2 px-8 py-4 bg-primary text-primary-foreground font-semibold rounded-lg hover:bg-primary/90 transition-all active:scale-95 shadow-lg shadow-primary/20"
              >
                Schedule Free Strategy Call <ChevronRight size={18} />
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* FAQ Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: faqs.map(faq => ({
              '@type': 'Question',
              name: faq.question,
              acceptedAnswer: {
                '@type': 'Answer',
                text: faq.answer,
              },
            })),
          }),
        }}
      />
    </main>
  )
}
