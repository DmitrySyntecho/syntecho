import Link from 'next/link'
import type { Metadata } from 'next'
import { ArrowRight, CheckCircle2, AlertCircle, Lightbulb, TrendingUp, Shield, Users, Zap, Clock, BarChart3, Code, Database } from 'lucide-react'
import { FadeIn } from '@/components/fade-in'

export const metadata: Metadata = {
  alternates: {
    canonical: '/services/software-development-consulting',
  },
  title: 'Software Development Consulting Services | Syntecho',
  description: 'Syntecho provides software development consulting services for businesses that need technical direction, project planning, system evaluation, architecture guidance, and practical execution strategy.',
  keywords: 'software development consulting, software development consultant, software development consulting services, software development consultants, custom software consulting, software consulting services, software development consulting company, application development consulting, software strategy consulting',
  openGraph: {
    title: 'Software Development Consulting | Syntecho',
    description: 'Strategic guidance for software, ERP, integrations, and automation decisions',
    type: 'website',
  },
}

const commonSituations = [
  {
    title: 'You Know You Need a Better System—But Not the Right Solution',
    description: 'Many businesses recognize they need custom software, integrations, or automation, but aren\'t sure what the best path is. We help you evaluate options and choose the approach that fits your situation.',
    icon: Lightbulb,
  },
  {
    title: 'You\'re About to Start a Project and Want to Reduce Risk',
    description: 'Before committing budget and timeline to a software project, you want an expert to review scope, architecture, vendor choice, or implementation strategy.',
    icon: Shield,
  },
  {
    title: 'A Vendor Gave You a Proposal—But You Need an Expert Review',
    description: 'You\'ve received quotes or proposals from vendors or consultants. You want an objective review to ensure scope is right, pricing is fair, and approach is sound.',
    icon: AlertCircle,
  },
  {
    title: 'Your Software Project Is Too Vague or Too Complex',
    description: 'Your project definition is unclear or the scope keeps changing. You need help translating business needs into a clear, actionable development plan.',
    icon: Code,
  },
  {
    title: 'You\'re Deciding Between ERP, Integrations, and Custom Software',
    description: 'You\'re evaluating whether to implement an ERP like Odoo, build integrations between systems, or develop custom software. You need guidance on trade-offs.',
    icon: Database,
  },
  {
    title: 'Internal Teams Need Outside Technical and Operational Perspective',
    description: 'Your team knows your business well but needs outside expertise on system architecture, platform selection, or implementation strategy.',
    icon: Users,
  },
]

const consultingTypes = [
  {
    title: 'Software Project Planning & Scoping',
    description: 'Help businesses define clear project scope, requirements, timeline, and investment before development begins. We translate vague business needs into concrete technical specifications.',
    icon: Zap,
  },
  {
    title: 'ERP Evaluation & Roadmap Planning',
    description: 'Businesses considering ERP systems (Odoo, NetSuite, SAP) get guidance on fit, implementation strategy, customization needs, and multi-phase rollout planning.',
    icon: TrendingUp,
  },
  {
    title: 'Odoo Consulting & Implementation Strategy',
    description: 'Strategic consulting on Odoo fit, configuration vs. customization, module selection, integration approach, and phased implementation planning.',
    icon: Database,
  },
  {
    title: 'Integration & Workflow Consulting',
    description: 'Help businesses plan how systems should connect: data flows, real-time syncing, workflow automation, and the best integration approach (APIs, middleware, custom).',
    icon: Zap,
  },
  {
    title: 'Custom Portal & Dashboard Consulting',
    description: 'Planning customer-facing, vendor, or internal portals: user experience, data requirements, system integrations, and implementation approach.',
    icon: BarChart3,
  },
  {
    title: 'AI Automation Strategy & Opportunity Assessment',
    description: 'Identify high-impact processes for AI automation, assess realistic benefits, evaluate implementation complexity, and plan automation roadmap.',
    icon: Lightbulb,
  },
  {
    title: 'Vendor & Development Partner Review',
    description: 'Get an expert review of vendor proposals, RFPs, or development partner recommendations. Assess scope, pricing, approach, and risk.',
    icon: CheckCircle2,
  },
  {
    title: 'Technical Direction for Growing Businesses',
    description: 'Growing companies get guidance on system architecture, technology choices, and technical decisions that set the foundation for scalability.',
    icon: Users,
  },
]

const benefits = [
  'Clarity on project scope, timeline, and investment before committing resources',
  'Better business and technology alignment—decisions tied to operational goals',
  'Reduced project risk through expert planning and vendor/partner review',
  'Smarter build vs. buy decisions and system selection',
  'Implementation planning that works in your business context',
  'Confidence in technical and operational decisions',
]

const consultingApproach = [
  {
    step: 'Understand Your Business Goals',
    description: 'We start by understanding what you\'re trying to solve: operational challenges, growth constraints, system gaps, or strategic initiatives. We listen to both leadership and operations teams.',
  },
  {
    step: 'Map Current Workflows and Constraints',
    description: 'We diagram how your business currently works: systems, processes, manual work, data flows. This reveals where the real bottlenecks and opportunities are.',
  },
  {
    step: 'Identify the Real Decision Points',
    description: 'Rather than jumping to solutions, we help you articulate the core decisions: build vs. buy, ERP vs. integrations, platform choice, integration approach, scope priorities.',
  },
  {
    step: 'Translate Complexity into a Practical Plan',
    description: 'We synthesize insights into a clear roadmap: what to do first, why, realistic timeline, investment range, and implementation phases.',
  },
  {
    step: 'Build a Foundation for Implementation',
    description: 'Whether we implement or hand off to another partner, the consulting creates a clear blueprint that reduces execution risk and keeps teams aligned.',
  },
]

const whoItFor = [
  'Businesses replacing manual processes with custom software or integrations',
  'Growing companies with disconnected systems causing operational friction',
  'Operations-heavy businesses evaluating Odoo, ERP, or system consolidation',
  'Leadership teams reviewing software proposals from vendors or consultants',
  'Companies planning major portals, integrations, or internal tools',
  'Businesses trying to recover or clarify a software project that\'s off track',
]

const faqs = [
  {
    question: 'What is software development consulting?',
    answer: 'Software development consulting provides strategic guidance and expert evaluation before, during, or after software projects. It helps businesses make smarter decisions about scope, platform, architecture, vendor choice, and implementation approach—reducing risk and improving outcomes.',
  },
  {
    question: 'When should a company hire a software development consultant?',
    answer: 'Companies benefit from consulting when they\'re making a major system or software decision (ERP, custom software, integrations, automation), need an expert to review a vendor proposal, are planning a complex project and want to reduce risk, or have a project that\'s unclear or off track.',
  },
  {
    question: 'Can software development consulting help before development starts?',
    answer: 'Yes—that\'s often when consulting is most valuable. We help businesses clarify scope, evaluate platform options, assess vendors, and build a solid plan before committing to development. This front-end clarity saves time and money.',
  },
  {
    question: 'Do you help evaluate Odoo, custom software, and integrations?',
    answer: 'Yes. We help businesses think through the trade-offs: when to use Odoo vs. custom software, when integrations make sense vs. a new system, and how to structure phased implementations that balance cost and risk.',
  },
  {
    question: 'Can you review another vendor\'s software proposal?',
    answer: 'Yes. We provide objective reviews of vendor proposals, RFPs, development partner recommendations, or project quotes. We assess scope clarity, technical approach, pricing reasonableness, and implementation risk.',
  },
  {
    question: 'What happens after the consulting phase?',
    answer: 'That\'s up to you. Some clients use consulting to make internal decisions. Others hire us to implement. Some hand off to another partner with a clear blueprint. The consulting creates a strong foundation for whatever execution path you choose.',
  },
]

export default function SoftwareDevelopmentConsultingPage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-background via-background/95 to-background">
      {/* Hero Section */}
      <section className="relative py-20 px-4 sm:py-32">
        <div className="max-w-4xl mx-auto text-center">
          <FadeIn>
            <h1 className="text-5xl sm:text-6xl font-bold text-foreground mb-6 text-balance leading-tight">
              Software Development Consulting Services for Better Technical Decisions
            </h1>
            <p className="text-xl text-foreground/70 mb-8 text-balance leading-relaxed">
              We help businesses plan, evaluate, and structure software initiatives with clearer scope, stronger system thinking, and practical execution guidance.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <Link
                href="/qualify?type=software-consulting"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-primary text-primary-foreground font-semibold rounded-lg hover:bg-primary/90 transition-all active:scale-95"
              >
                Book a Strategy Call <ArrowRight size={20} />
              </Link>
              <Link
                href="#approach"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 border-2 border-primary text-primary font-semibold rounded-lg hover:bg-primary/5 transition-all"
              >
                Learn Our Approach
              </Link>
            </div>

            {/* Hero Support Points */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 text-sm text-foreground/70">
              {['Clarify what to build and why', 'Evaluate systems, vendors, and architecture', 'Reduce project risk before development starts', 'Improve execution on software, ERP, and integration projects', 'Align business goals with technical decisions'].map((point) => (
                <div key={point} className="flex items-center gap-2">
                  <CheckCircle2 size={16} className="text-primary flex-shrink-0" />
                  <span>{point}</span>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Why Consulting Matters */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <FadeIn>
            <h2 className="text-4xl font-bold text-foreground mb-6 text-balance">
              Software Development Consulting That Helps You Make Smarter Decisions
            </h2>
            <p className="text-lg text-foreground/70 mb-6 leading-relaxed">
              Many businesses know they need better systems, automation, reporting, integrations, or custom software, but aren't always sure what the right next step is. They understand there's a problem, but the solution path is unclear.
            </p>
            <p className="text-lg text-foreground/70 mb-6 leading-relaxed">
              The biggest risk is often starting with the wrong scope, wrong platform, wrong vendor, or wrong assumptions. Once you're committed to a path—budget spent, team assigned, timelines set—it's expensive and demoralizing to pivot.
            </p>
            <p className="text-lg text-foreground/70 leading-relaxed">
              That's where consulting changes the equation. Expert guidance upfront clarifies decisions, reduces risk, and puts you on the right path before major investment.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* What We Help With */}
      <section className="py-20 px-4 bg-card/30">
        <div className="max-w-4xl mx-auto">
          <FadeIn>
            <h2 className="text-4xl font-bold text-foreground mb-12 text-center">
              What Our Software Development Consulting Services Can Help With
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {['Project discovery and scope definition', 'Build vs. buy vs. customize decisions', 'ERP and systems strategy', 'Architecture and technical planning', 'Vendor and development partner evaluation', 'Recovery for stalled or unclear software projects'].map((service) => (
                <div key={service} className="flex items-start gap-3 p-4 rounded-lg border border-border/50 bg-background/50">
                  <Zap size={20} className="text-primary flex-shrink-0 mt-1" />
                  <p className="font-medium text-foreground">{service}</p>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Common Situations */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <FadeIn>
            <h2 className="text-4xl font-bold text-foreground mb-12 text-center">
              Common Situations Where Software Development Consulting Helps
            </h2>
            <div className="space-y-4">
              {commonSituations.map((situation) => {
                const Icon = situation.icon
                return (
                  <div key={situation.title} className="p-6 rounded-xl border border-border/50 bg-card/50 hover:border-primary/30 transition-colors">
                    <div className="flex gap-4 items-start">
                      <Icon size={24} className="text-primary flex-shrink-0 mt-1" />
                      <div>
                        <h3 className="font-bold text-foreground mb-2">{situation.title}</h3>
                        <p className="text-foreground/70">{situation.description}</p>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-20 px-4 bg-primary/5">
        <div className="max-w-4xl mx-auto">
          <FadeIn>
            <h2 className="text-4xl font-bold text-foreground mb-12 text-center">
              Benefits of Software Development Consulting
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {benefits.map((benefit) => (
                <div key={benefit} className="flex gap-3 items-start">
                  <CheckCircle2 size={20} className="text-primary flex-shrink-0 mt-1" />
                  <p className="text-foreground/80">{benefit}</p>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Consulting Types */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <FadeIn>
            <h2 className="text-4xl font-bold text-foreground mb-12 text-center">
              Types of Consulting Engagements We Support
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {consultingTypes.map((type) => {
                const Icon = type.icon
                return (
                  <div key={type.title} className="p-6 rounded-xl border border-border/50 bg-card/50">
                    <Icon size={24} className="text-primary mb-3" />
                    <h3 className="font-bold text-foreground mb-2">{type.title}</h3>
                    <p className="text-foreground/70 text-sm">{type.description}</p>
                  </div>
                )
              })}
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Approach */}
      <section id="approach" className="py-20 px-4 bg-card/30">
        <div className="max-w-4xl mx-auto">
          <FadeIn>
            <h2 className="text-4xl font-bold text-foreground mb-12 text-center">
              Our Approach to Software Development Consulting
            </h2>
            <div className="space-y-4">
              {consultingApproach.map((item, index) => (
                <div key={item.step} className="flex gap-6 items-start">
                  <div className="flex-shrink-0">
                    <div className="flex items-center justify-center h-10 w-10 rounded-full bg-primary text-primary-foreground font-bold">
                      {index + 1}
                    </div>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-foreground mb-2">{item.step}</h3>
                    <p className="text-foreground/70">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Who It's For */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <FadeIn>
            <h2 className="text-4xl font-bold text-foreground mb-6 text-center">
              Who This Service Is For
            </h2>
            <p className="text-lg text-foreground/70 mb-12 text-center text-balance">
              This service is best for businesses that need experienced guidance before making a major software, systems, automation, or ERP decision. It's for leadership teams, operators, and technical decision-makers.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {whoItFor.map((item) => (
                <div key={item} className="flex gap-3 items-start p-4 rounded-lg bg-background/50 border border-border/50">
                  <CheckCircle2 size={20} className="text-primary flex-shrink-0 mt-0.5" />
                  <p className="text-foreground/80">{item}</p>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 px-4 bg-card/30">
        <div className="max-w-3xl mx-auto">
          <FadeIn>
            <h2 className="text-4xl font-bold text-foreground mb-12 text-center">
              Frequently Asked Questions
            </h2>
            <div className="space-y-6">
              {faqs.map((faq) => (
                <div key={faq.question} className="p-6 rounded-xl border border-border/50 bg-background/50">
                  <h3 className="font-bold text-foreground mb-3 text-lg">{faq.question}</h3>
                  <p className="text-foreground/70 leading-relaxed">{faq.answer}</p>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Related Services */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <FadeIn>
            <h2 className="text-3xl font-bold text-foreground mb-12 text-center">
              Related Services
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                { title: 'Custom Software Development Services', href: '/services/custom-software-development-services' },
                { title: 'Odoo Integration Services', href: '/services/odoo-integration-services' },
                { title: 'API Integration Services', href: '/services/api-integration-services' },
                { title: 'AI Automation Services', href: '/services/ai-automation-services' },
                { title: 'Portal Development Services', href: '/services/portal-development-services' },
                { title: 'Custom Application Development', href: '/services/custom-application-development' },
              ].map((service) => (
                <Link
                  key={service.href}
                  href={service.href}
                  className="p-4 rounded-lg border border-border/50 hover:border-primary/30 text-foreground hover:text-primary transition-colors font-medium"
                >
                  {service.title} <ArrowRight size={16} className="inline ml-2" />
                </Link>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 px-4 bg-primary/5">
        <div className="max-w-3xl mx-auto text-center">
          <FadeIn>
            <h2 className="text-4xl font-bold text-foreground mb-6 text-balance">
              Need Clearer Direction Before You Commit to a Software Project?
            </h2>
            <p className="text-lg text-foreground/70 mb-10 text-balance">
              Schedule a strategy call to evaluate your systems, plan your software initiative, and define the right technical path before execution begins.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/qualify?type=software-consulting"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-primary text-primary-foreground font-semibold rounded-lg hover:bg-primary/90 transition-all active:scale-95"
              >
                Book a Strategy Call <ArrowRight size={20} />
              </Link>
              <Link
                href="mailto:hello@syntecho.io"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 border-2 border-primary text-primary font-semibold rounded-lg hover:bg-primary/5 transition-all"
              >
                Get Expert Project Guidance
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>
    </main>
  )
}
