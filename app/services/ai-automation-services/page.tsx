import Link from 'next/link'
import type { Metadata } from 'next'
import { Zap, Bot, TrendingUp, CheckCircle2, AlertCircle, BarChart3, Clock, Workflow, FileText, Send, Database, Brain, ArrowRight } from 'lucide-react'
import { FadeIn } from '@/components/fade-in'

export const metadata: Metadata = {
  alternates: {
    canonical: 'https://syntecho.com/services/ai-automation-services/',
  },
  title: 'AI Automation Services | Business Workflow Automation | Syntecho',
  description: 'Syntecho provides AI automation services for businesses that want to streamline workflows, reduce manual work, improve response times, connect systems, and build practical AI-driven operational processes.',
  keywords: 'ai automation services, ai automation company, ai automation agency, business process automation ai, ai workflow automation services, artificial intelligence automation services, ai business automation, ai automation solutions, ai automation consulting',
  openGraph: {
    title: 'AI Automation Services for Smarter Business Workflows | Syntecho',
    description: 'Design and implement AI automation systems that reduce manual work, improve speed, connect workflows, and make operations more consistent across teams and systems.',
    type: 'website',
  },
}

const automationTypes = [
  {
    icon: Send,
    title: 'Lead Intake & Qualification Automation',
    description: 'Automate lead capture, qualification scoring, and routing to the right team member. Reduce manual qualification time and ensure leads are handled consistently and fast.',
  },
  {
    icon: Clock,
    title: 'Sales & Follow-Up Automation',
    description: 'Automate follow-up scheduling, email and SMS sequences, and customer outreach workflows. Improve response times and ensure nothing falls through the cracks.',
  },
  {
    icon: Workflow,
    title: 'Communication & Client Workflows',
    description: 'Automate email, SMS, and notification workflows triggered by business events. Connect communication to systems so clients, vendors, and staff get timely, relevant updates.',
  },
  {
    icon: FileText,
    title: 'Document & Form Processing Automation',
    description: 'Automate document intake, extraction, routing, and processing. Replace manual data entry and improve consistency in handling forms and documents.',
  },
  {
    icon: Database,
    title: 'ERP, CRM & Portal Automation',
    description: 'Automate workflows that span your ERP, CRM, portal, or accounting system. Reduce manual data entry and system hopping. Keep data consistent across platforms.',
  },
  {
    icon: Brain,
    title: 'AI-Assisted Reporting & Decision Support',
    description: 'Build AI-powered dashboards, reports, and alerts that surface insights, flag issues, and support faster decision-making. Turn data into actionable intelligence.',
  },
]

const problems = [
  {
    issue: 'Teams Spend Too Much Time on Repetitive Admin Work',
    description: 'Manual data entry, form processing, email follow-ups, and status updates consume staff hours that could be spent on higher-value work.',
  },
  {
    issue: 'Leads Are Not Handled Fast Enough',
    description: 'Prospects get routed through email chains, spreadsheets, and manual processes. Response time is slow and some leads fall through the cracks.',
  },
  {
    issue: 'Information Gets Stuck Between People or Systems',
    description: 'Critical information doesn\'t flow from one system to another. Different teams manually copy data, creating delays, errors, and inconsistency.',
  },
  {
    issue: 'Processes Depend Too Much on Manual Consistency',
    description: 'Important processes rely on people remembering steps. Results vary based on who handles it. Scaling requires hiring more people, not automation.',
  },
  {
    issue: 'Staff Is Overloaded With Process-Heavy Work',
    description: 'Teams are bottlenecked by workflows that could be streamlined. You want to serve more clients or handle more volume without proportional headcount growth.',
  },
  {
    issue: 'The Business Wants AI, But Needs a Practical Use Case',
    description: 'Leadership sees AI potential but needs grounded projects that solve real operational problems, not experimental pilots with unclear ROI.',
  },
]

const benefits = [
  'Faster execution reducing time to act on leads, approvals, and operational tasks',
  'Less manual work freeing staff from repetitive tasks to focus on higher-value work',
  'More consistent processes ensuring workflows execute the same way every time',
  'Better scalability handling more volume, leads, or customers without proportional cost increase',
  'Better operational leverage applying AI to workflows where it matters most for business results',
]

const relatedServices = [
  { title: 'Custom Software Development Services', href: '/services/custom-software-development-services' },
  { title: 'API Integration Services', href: '/services/api-integration-services' },
  { title: 'Odoo Integration Services', href: '/services/odoo-integration-services' },
  { title: 'Odoo Consulting', href: '/services/odoo-consulting' },
  { title: 'ERP Software Development Services', href: '/services/erp-software-development' },
  { title: 'Portal Development Services', href: '/services/portal-development-services' },
  { title: 'Custom Application Development', href: '/services/custom-application-development' },
  { title: 'Software Development Consulting', href: '/services/software-development-consulting' },
]

const approach = [
  {
    step: 'Start with the Workflow',
    description: 'Understand the current process, where friction exists, what manual steps happen, and where automation creates the most value.',
  },
  {
    step: 'Focus on Practical Use Cases',
    description: 'Target workflows with clear ROI and business outcomes—speed, consistency, cost savings, or scalability. Skip the experimental AI pilots.',
  },
  {
    step: 'Connect to Your System Stack',
    description: 'Build automation that connects to your ERP, CRM, portal, accounting, or operational systems. Make AI part of your actual workflows.',
  },
  {
    step: 'Build With Control & Visibility',
    description: 'Create dashboards, logs, and alerts so teams understand what the automation is doing and can intervene when needed.',
  },
  {
    step: 'Support Ongoing Expansion',
    description: 'Start with one workflow, prove the model, and systematically expand automation to other areas of the business.',
  },
]

const faqItems = [
  {
    question: 'What are AI automation services?',
    answer: 'AI automation services help businesses design and implement systems that use AI and automation to handle repetitive, manual, or time-consuming workflows. This includes lead qualification, email automation, document processing, ERP integration, and operational workflows. The goal is to reduce manual work, improve consistency, and help teams execute faster.',
  },
  {
    question: 'What kinds of workflows can be automated?',
    answer: 'Repetitive workflows with clear logic are good candidates. Examples include lead routing, follow-up sequences, document intake and processing, approval workflows, communication triggers, and data synchronization between systems. Any workflow that\'s manual, repetitive, or involves system hopping is worth evaluating.',
  },
  {
    question: 'Do AI automation services always require AI?',
    answer: 'Not always. Some workflows benefit from rules-based automation (if this happens, do that). Others benefit from AI-driven logic (scoring, classification, routing). We recommend AI when the workflow has variability, when human judgment is hard to codify, or when you need intelligent routing. For other workflows, simpler automation is more practical.',
  },
  {
    question: 'Can AI automation connect with our existing systems?',
    answer: 'Yes. We design automation that integrates with your ERP, CRM, portal, accounting software, and operational tools. Data flows between systems so automation isn\'t limited to one platform. Integration requires APIs or middleware, which we help design and implement. See our <Link href="/services/api-integration-services" className="text-primary hover:underline">API Integration Services</Link> for more details on connecting your systems.',
  },
  {
    question: 'Can AI automation help with lead qualification and follow-up?',
    answer: 'Absolutely. Lead qualification automation can score prospects based on their profile, route them to the right team, and trigger follow-up sequences. This reduces qualification time and ensures leads are handled consistently and fast. Combined with email and SMS automation, you create a complete lead handling workflow.',
  },
  {
    question: 'How do you decide where AI should be used?',
    answer: 'We start by understanding your workflows, pain points, and outcomes that matter. We evaluate workflows based on volume, complexity, current manual effort, and ROI potential. We focus on workflows that have clear business impact—speed, cost savings, consistency, or scalability. We avoid experimental pilots and focus on practical, measurable improvements.',
  },
]

const goodFitExamples = [
  'Businesses with repetitive internal workflows that consume staff time',
  'Teams handling high lead volume or follow-up volume',
  'Companies with process bottlenecks across software systems',
  'Organizations using ERP, CRM, portals, and operational dashboards',
  'Businesses looking for practical AI use cases, not hype',
  'Operations-heavy teams that want to improve execution without adding overhead',
]

export default function AIAutomationServices() {
  return (
    <main className="min-h-screen bg-background">
      {/* Hero */}
      <section className="py-16 md:py-24 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <FadeIn>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6 text-balance leading-tight">
              AI Automation That Actually Replaces Manual Work
            </h1>
          </FadeIn>

          <FadeIn delay={0.1}>
            <p className="text-lg md:text-xl text-foreground/70 mb-8 text-balance leading-relaxed max-w-2xl mx-auto">
              We design AI-powered systems that automate workflows, process data, and support decisions — so your team can focus on what matters.
            </p>
          </FadeIn>

          <FadeIn delay={0.2}>
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <Link
                href={`/qualify?type=ai-automation`}
                className="inline-flex items-center justify-center px-8 py-4 bg-primary text-primary-foreground font-semibold rounded-lg hover:bg-primary/90 transition-colors duration-200"
              >
                Book a Strategy Call
              </Link>
              <Link
                href={`/qualify?type=ai-automation`}
                className="inline-flex items-center justify-center px-8 py-4 border-2 border-primary text-primary font-semibold rounded-lg hover:bg-primary/5 transition-colors duration-200"
              >
                Discuss Your Automation Goals
              </Link>
            </div>
          </FadeIn>

          <FadeIn delay={0.25}>
            <p className="text-sm text-foreground/60">
              Serving businesses across South Florida and beyond. <Link href="/locations/custom-software-development-west-palm-beach" className="text-primary hover:underline">Learn more about our West Palm Beach office</Link>.
            </p>
          </FadeIn>

          <FadeIn delay={0.3}>
            <div className="grid md:grid-cols-2 gap-4 max-w-2xl mx-auto">
              {[
                'Automate repetitive workflows and admin-heavy tasks',
                'Improve lead handling, routing, and follow-up speed',
                'Connect AI with ERP, CRM, portals, and internal systems',
                'Streamline document, communication, and approval processes',
                'Build practical automation around real operational needs',
              ].map((point, i) => (
                <div key={i} className="flex gap-3 text-left text-foreground/70 text-sm">
                  <CheckCircle2 size={18} className="text-primary flex-shrink-0 mt-0.5" />
                  <span>{point}</span>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Section: What AI Automation Actually Does */}
      <section className="py-16 md:py-24 px-4 bg-card/30 border-y border-border/50">
        <div className="max-w-4xl mx-auto">
          <FadeIn>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-8 text-balance">
              What AI Automation Actually Does
            </h2>
            <p className="text-lg text-foreground/70 mb-8 leading-relaxed">
              AI is not just chatbots. It can:
            </p>
          </FadeIn>

          <FadeIn delay={0.1}>
            <ul className="space-y-4 mb-8">
              {[
                'process incoming data',
                'automate workflows',
                'qualify leads',
                'generate reports',
                'support decision-making',
              ].map((item, i) => (
                <li key={i} className="flex gap-3 text-lg text-foreground/70">
                  <CheckCircle2 size={24} className="text-primary flex-shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </FadeIn>

          <FadeIn delay={0.2}>
            <p className="text-lg text-foreground/70 italic border-l-4 border-primary/30 pl-4">
              The real value is not AI — it's automation.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Section: What We Can Include */}
      <section className="py-16 md:py-24 px-4">
        <div className="max-w-5xl mx-auto">
          <FadeIn>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-12 text-balance">
              What Our AI Automation Services Can Include
            </h2>
          </FadeIn>

          <div className="grid md:grid-cols-2 gap-6">
            {automationTypes.map((type, i) => (
              <FadeIn key={i} delay={i * 0.05}>
                <div className="p-6 rounded-lg border border-border/50 bg-card/50 backdrop-blur-sm hover:border-primary/30 transition-colors duration-200">
                  <div className="flex gap-4 mb-4">
                    <div className="flex-shrink-0">
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                        <type.icon className="h-6 w-6 text-primary" />
                      </div>
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-foreground mb-2">{type.title}</h3>
                      <p className="text-sm text-foreground/70">{type.description}</p>
                    </div>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Section: Where AI Automation Creates Impact */}
      <section className="py-16 md:py-24 px-4">
        <div className="max-w-4xl mx-auto">
          <FadeIn>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-12 text-balance">
              Where AI Automation Creates Impact
            </h2>
          </FadeIn>

          <div className="grid md:grid-cols-2 gap-6">
            {[
              'Lead qualification and routing',
              'Customer support automation',
              'Workflow automation across departments',
              'Data processing and reporting',
              'Internal operations optimization',
            ].map((item, i) => (
              <FadeIn key={i} delay={i * 0.05}>
                <div className="p-6 rounded-lg border border-border/50 bg-card/50 hover:border-primary/30 transition-colors duration-200">
                  <div className="flex gap-3">
                    <Zap className="h-6 w-6 text-primary flex-shrink-0 mt-0.5" />
                    <span className="text-lg font-medium text-foreground">{item}</span>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Section: AI Automation Cost */}
      <section className="py-16 md:py-24 px-4 bg-card/30 border-y border-border/50">
        <div className="max-w-4xl mx-auto">
          <FadeIn>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-8 text-balance">
              AI Automation Cost
            </h2>
            <p className="text-lg text-foreground/70 mb-8">
              Typical range:
            </p>
          </FadeIn>

          <FadeIn delay={0.1}>
            <div className="space-y-4 mb-8">
              {[
                { label: 'Basic automation', range: '$10,000 – $30,000' },
                { label: 'Integrated systems', range: '$30,000 – $100,000+' },
              ].map((tier, i) => (
                <div key={i} className="p-6 rounded-lg border border-border/50 bg-background/50 flex justify-between items-center">
                  <span className="text-lg font-medium text-foreground">{tier.label}</span>
                  <span className="text-lg font-bold text-primary">{tier.range}</span>
                </div>
              ))}
            </div>
          </FadeIn>

          <FadeIn delay={0.2}>
            <Link
              href="/resources/ai-automation-cost"
              className="inline-flex items-center gap-2 text-primary hover:underline text-lg font-medium"
            >
              View detailed cost breakdown
              <ArrowRight size={20} />
            </Link>
          </FadeIn>
        </div>
      </section>

      {/* Section: Why Most AI Projects Don't Work */}
      <section className="py-16 md:py-24 px-4">
        <div className="max-w-4xl mx-auto">
          <FadeIn>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-12 text-balance">
              Why Most AI Projects Don't Work
            </h2>
          </FadeIn>

          <div className="grid md:grid-cols-3 gap-6 mb-12">
            {[
              'no integration with systems',
              'no clear workflows',
              'no business logic',
            ].map((reason, i) => (
              <FadeIn key={i} delay={i * 0.05}>
                <div className="p-6 rounded-lg border-2 border-destructive/30 bg-destructive/5">
                  <AlertCircle className="h-8 w-8 text-destructive mb-3" />
                  <p className="text-lg font-medium text-foreground">{reason}</p>
                </div>
              </FadeIn>
            ))}
          </div>

          <FadeIn delay={0.3}>
            <p className="text-xl font-semibold text-foreground italic border-l-4 border-destructive pl-4">
              AI without systems = wasted investment.
            </p>
          </FadeIn>
        </div>
      </section>
      <section className="py-16 md:py-24 px-4 bg-card/30 border-y border-border/50">
        <div className="max-w-5xl mx-auto">
          <FadeIn>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-12 text-balance">
              Common Business Problems AI Automation Can Solve
            </h2>
          </FadeIn>

          <div className="space-y-6">
            {problems.map((problem, i) => (
              <FadeIn key={i} delay={i * 0.05}>
                <div className="flex gap-4">
                  <AlertCircle className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold text-foreground mb-2">{problem.issue}</h3>
                    <p className="text-foreground/70">{problem.description}</p>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Section: Benefits */}
      <section className="py-16 md:py-24 px-4">
        <div className="max-w-4xl mx-auto">
          <FadeIn>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-12 text-balance">
              Benefits of AI Automation Services
            </h2>
          </FadeIn>

          <div className="space-y-4">
            {benefits.map((benefit, i) => (
              <FadeIn key={i} delay={i * 0.05}>
                <div className="flex gap-4 p-4 rounded-lg border border-border/50 bg-background hover:border-primary/30 transition-colors duration-200">
                  <TrendingUp className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                  <p className="text-foreground/80 font-medium">{benefit}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Section: Automation Project Types */}
      <section className="py-16 md:py-24 px-4 bg-card/30 border-y border-border/50">
        <div className="max-w-5xl mx-auto">
          <FadeIn>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-12 text-balance">
              Types of AI Automation Projects We Support
            </h2>
          </FadeIn>

          <div className="grid md:grid-cols-2 gap-4">
            {[
              'Lead Intake & Qualification Automation',
              'Sales & Follow-Up Automation',
              'Client & Vendor Communication Workflows',
              'ERP & CRM Automation',
              'Document & Form Processing Workflows',
              'Internal Approvals & Task Routing',
              'Notification & Alert Systems',
              'AI-Assisted Operational Tools',
            ].map((project, i) => (
              <FadeIn key={i} delay={i * 0.05}>
                <div className="flex items-center gap-3 p-4 rounded-lg border border-border/50 bg-background hover:border-primary/30 transition-colors duration-200">
                  <Workflow className="h-5 w-5 text-primary flex-shrink-0" />
                  <span className="font-medium text-foreground">{project}</span>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Section: Our Approach */}
      <section className="py-16 md:py-24 px-4">
        <div className="max-w-4xl mx-auto">
          <FadeIn>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-12 text-balance">
              Our Approach to AI Automation Services
            </h2>
          </FadeIn>

          <div className="space-y-6">
            {approach.map((item, i) => (
              <FadeIn key={i} delay={i * 0.05}>
                <div className="relative pl-8">
                  <div className="absolute left-0 top-2 flex h-6 w-6 items-center justify-center rounded-full bg-primary text-primary-foreground text-sm font-semibold">
                    {i + 1}
                  </div>
                  <h3 className="font-semibold text-foreground mb-2 text-lg">{item.step}</h3>
                  <p className="text-foreground/70">{item.description}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Section: Related Services */}
      <section className="py-16 md:py-24 px-4 bg-card/30 border-y border-border/50">
        <div className="max-w-5xl mx-auto">
          <FadeIn>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-12 text-balance">
              Related Services
            </h2>
          </FadeIn>

          <div className="grid md:grid-cols-2 gap-4">
            {relatedServices.map((service, i) => (
              <FadeIn key={i} delay={i * 0.05}>
                <Link
                  href={service.href}
                  className="flex items-center justify-between p-4 rounded-lg border border-border/50 bg-background hover:border-primary/50 hover:bg-primary/5 transition-all duration-200 group"
                >
                  <span className="font-medium text-foreground group-hover:text-primary transition-colors">{service.title}</span>
                  <ArrowRight className="h-5 w-5 text-foreground/40 group-hover:text-primary group-hover:translate-x-1 transition-all" />
                </Link>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Section: Who It's For */}
      <section className="py-16 md:py-24 px-4">
        <div className="max-w-4xl mx-auto">
          <FadeIn>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6 text-balance">
              Who This Service Is For
            </h2>
            <p className="text-lg text-foreground/70 mb-8 leading-relaxed">
              AI automation services are a strong fit for businesses that want to reduce manual workload, improve process speed, and apply AI in ways that support actual operations. If your team is overloaded with repetitive tasks, if lead handling is slow, if information doesn\'t flow between systems, or if you need practical automation that ties to real business outcomes, this is the right fit.
            </p>
          </FadeIn>

          <FadeIn delay={0.1}>
            <div className="grid md:grid-cols-2 gap-4">
              {goodFitExamples.map((example, i) => (
                <div key={i} className="flex gap-3 p-4 rounded-lg border border-border/50 bg-card/50">
                  <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                  <span className="text-foreground/80">{example}</span>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Section: FAQ */}
      <section className="py-16 md:py-24 px-4 bg-card/30 border-y border-border/50">
        <div className="max-w-4xl mx-auto">
          <FadeIn>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-12 text-balance">
              Frequently Asked Questions
            </h2>
          </FadeIn>

          <div className="space-y-6">
            {faqItems.map((item, i) => (
              <FadeIn key={i} delay={i * 0.05}>
                <details className="group rounded-lg border border-border/50 bg-background p-6 hover:border-primary/30 transition-colors duration-200">
                  <summary className="flex cursor-pointer items-center justify-between font-semibold text-foreground">
                    {item.question}
                    <span className="transition-transform group-open:rotate-180">
                      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                      </svg>
                    </span>
                  </summary>
                  <p className="mt-4 text-foreground/70">{item.answer}</p>
                </details>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-16 md:py-24 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <FadeIn>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6 text-balance">
              Want to Use AI to Improve Real Business Workflows, Not Just Experiment With It?
            </h2>
            <p className="text-lg text-foreground/70 mb-8 text-balance leading-relaxed">
              A good automation strategy starts with understanding your repetitive work, slow execution, and disconnected systems. Practical AI automation improves speed, consistency, and leverage. Let\'s discuss where automation creates the most impact for your business.
            </p>
          </FadeIn>

          <FadeIn delay={0.1}>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href={`/qualify?type=ai-automation`}
                className="inline-flex items-center justify-center px-8 py-4 bg-primary text-primary-foreground font-semibold rounded-lg hover:bg-primary/90 transition-colors duration-200"
              >
                Book a Strategy Call
              </Link>
              <Link
                href={`/qualify?type=ai-automation`}
                className="inline-flex items-center justify-center px-8 py-4 border-2 border-primary text-primary font-semibold rounded-lg hover:bg-primary/5 transition-colors duration-200"
              >
                Discuss Your Automation Goals
              </Link>
            </div>
          </FadeIn>

          <FadeIn delay={0.2}>
            <p className="mt-8 text-sm text-foreground/60">
              Syntecho is a <Link href="/" className="text-primary hover:underline">custom software development company</Link> specializing in AI automation systems that streamline operations and reduce manual work across your business.
            </p>
          </FadeIn>
        </div>
      </section>
    </main>
  )
}
