import Link from 'next/link'
import type { Metadata } from 'next'
import { Code, ArrowRight, Database, Zap, TrendingUp, Shield, CheckCircle2, AlertCircle, BarChart3, Clock, Users, Workflow } from 'lucide-react'
import { FadeIn } from '@/components/fade-in'

export const metadata: Metadata = {
  alternates: {
    canonical: 'https://syntecho.com/services/custom-application-development/',
  },
  title: 'Custom Application Development Services | Syntecho',
  description: 'Syntecho provides custom application development services for businesses that need tailored web and business applications, workflow systems, internal tools, portals, and scalable operational software.',
  keywords: 'custom application development, custom application development company, custom application development services, custom application development solutions, custom application development company usa, custom application software development, application development services, business application development services, custom app development company',
  openGraph: {
    title: 'Custom Application Development Services for Tailored Business Software | Syntecho',
    description: 'Build custom applications tailored to your business workflows, processes, and operations. Replace spreadsheets and disconnected tools with connected business software.',
    type: 'website',
  },
}

const problemsSolved = [
  {
    icon: AlertCircle,
    title: 'Work Lives in Spreadsheets',
    description: 'Teams manage operations through unstructured spreadsheets. This creates inconsistency, version control problems, and operational risk.',
  },
  {
    icon: Users,
    title: 'No Clear Process Structure',
    description: 'Processes depend on people remembering the next step. There\'s no system to enforce workflows, approvals, or accountability.',
  },
  {
    icon: Database,
    title: 'Systems Don\'t Talk to Each Other',
    description: 'Your CRM, ERP, accounting, and operational tools operate in silos. Data exists in multiple places with inconsistent versions.',
  },
  {
    icon: Clock,
    title: 'No Single Operational Hub',
    description: 'There\'s no unified place to manage activity, track status, or see what\'s happening across your business.',
  },
  {
    icon: TrendingUp,
    title: 'Generic Software Doesn\'t Fit',
    description: 'Off-the-shelf platforms force you into their workflows. You either compromise operations or accept manual workarounds.',
  },
  {
    icon: BarChart3,
    title: 'Growth Creates Complexity',
    description: 'As you scale, manual processes break. You need operational systems designed to grow with your business.',
  },
]

const applicationTypes = [
  {
    icon: Workflow,
    title: 'Internal Operations Systems',
    description: 'Custom applications for resource management, inventory tracking, project coordination, team scheduling, and operational control—built around your specific workflows.',
  },
  {
    icon: CheckCircle2,
    title: 'Approval Workflow Applications',
    description: 'Form submission, routing, approvals, and execution—all in one system with full audit trails and notification management.',
  },
  {
    icon: Users,
    title: 'Client and Customer Portals',
    description: 'Self-service applications where clients track orders, manage accounts, submit requests, and access data—improving satisfaction while reducing support costs.',
  },
  {
    icon: Database,
    title: 'Vendor and Partner Portals',
    description: 'Applications for vendors, partners, and suppliers to collaborate—supply chain visibility, order management, real-time communication, and performance tracking.',
  },
  {
    icon: BarChart3,
    title: 'Reporting and Dashboard Applications',
    description: 'Real-time dashboards pulling from multiple systems. KPI tracking, business intelligence, operational visibility, and executive reporting in one unified place.',
  },
  {
    icon: Code,
    title: 'Field and Service Workflow Apps',
    description: 'Applications for field teams, service coordinators, or mobile workers. Real-time task assignment, location services, photo capture, reporting, and time tracking.',
  },
  {
    icon: Zap,
    title: 'Finance and Back-Office Tools',
    description: 'Expense management, reimbursement tracking, invoice processing, procurement workflows, and financial controls built into custom applications.',
  },
  {
    icon: TrendingUp,
    title: 'Multi-User Business Management Apps',
    description: 'Complex applications managing multiple user groups, roles, permissions, and workflows. Quote management, order processing, resource allocation, and business coordination.',
  },
]

const benefits = [
  'Applications designed around your workflows—not forcing your business into generic templates',
  'Better workflow control with structured processes, approvals, automation, and enforcement',
  'Improved efficiency by replacing spreadsheets, email, and manual processes with operational software',
  'Enhanced visibility with unified dashboards, reporting, and real-time operational status',
  'User experience built specifically for your team—easier adoption and higher productivity',
  'Scalable systems that grow with your business without proportional complexity',
]

const faqs = [
  {
    question: 'What is custom application development?',
    answer: 'Custom application development involves designing and building software applications specifically for your business workflows and needs. Unlike off-the-shelf platforms, custom applications are built around your processes, your team structure, your integrations, and your reporting requirements. This delivers better user experience, higher efficiency, and stronger alignment with operations.',
  },
  {
    question: 'What kinds of applications can you build?',
    answer: 'We build internal business applications, client and customer portals, vendor and partner portals, workflow and approval systems, reporting and dashboard applications, field service apps, finance and back-office tools, and multi-user business management applications. Essentially any application that solves a real business problem or improves how teams work.',
  },
  {
    question: 'How is a custom application different from custom software?',
    answer: 'Custom applications typically focus on a specific workflow or user group. Custom software development is broader—it might include multiple connected systems, complex integrations, comprehensive business system redesigns, or platform architecture. Applications are often more focused and phased. We can help with both, sometimes starting with a focused application and expanding into broader software systems.',
  },
  {
    question: 'Can a custom application connect with our current systems?',
    answer: 'Yes. Connection and integration are core to our approach. We build applications that integrate seamlessly with Salesforce, NetSuite, Odoo, QuickBooks, custom systems, and other platforms. Data flows cleanly across your entire tech stack without manual entry or data silos.',
  },
  {
    question: 'Do custom applications work for growing businesses?',
    answer: 'Absolutely. Custom applications scale with your business. We design them for growth—clean architecture, modular design, and phased feature expansion. As your business grows, your application evolves without needing replacement. You maintain full code ownership and control over your future.',
  },
  {
    question: 'Can you build web-based applications for our team and outside users?',
    answer: 'Yes. We build applications for internal teams, customer-facing applications, partner portals, and multi-audience systems. Web-based applications work on desktop, tablet, and mobile—accessible to your team, customers, and partners whenever they need it.',
  },
]

const relatedServices = [
  { title: 'Custom Software Development Services', href: '/services/custom-software-development-services' },
  { title: 'Software Development Consulting', href: '/services/software-development-consulting' },
  { title: 'Portal Development Services', href: '/services/portal-development-services' },
  { title: 'API Integration Services', href: '/services/api-integration-services' },
  { title: 'Odoo Consulting', href: '/services/odoo-consulting' },
  { title: 'Odoo Integration Services', href: '/services/odoo-integration-services' },
  { title: 'AI Automation Services', href: '/services/ai-automation-services' },
]

export default function CustomApplicationDevelopment() {
  return (
    <>
      <script type="application/ld+json">
        {JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'Service',
          name: 'Custom Application Development Services',
          description: 'Custom application development services for business workflows and operations',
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
                Custom Application Development Services for Tailored Business Software
              </h1>
            </FadeIn>

            <FadeIn delay={0.1}>
              <p className="text-xl text-foreground/70 max-w-3xl mb-8 text-balance leading-relaxed">
                We design and build custom applications that help businesses streamline operations, replace manual workflows, connect systems, and support growth with software built around how the business actually works.
              </p>
            </FadeIn>

            <FadeIn delay={0.2} className="flex flex-col sm:flex-row gap-4 mb-12">
              <Link href="/qualify?type=custom-application" className="inline-flex items-center justify-center px-8 py-4 bg-primary text-primary-foreground font-semibold rounded-lg hover:bg-primary/90 transition-all duration-200">
                Book a Strategy Call
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
              <Link href="#form" className="inline-flex items-center justify-center px-8 py-4 border-2 border-primary text-primary font-semibold rounded-lg hover:bg-primary/5 transition-all duration-200">
                Discuss Your Application
              </Link>
            </FadeIn>

            <FadeIn delay={0.3}>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {[
                  'Built around your workflows and team needs',
                  'Replace spreadsheets and disconnected processes',
                  'Connect data, users, and approvals in one system',
                  'Create scalable web-based business applications',
                  'Improve visibility, control, and efficiency',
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

        {/* Why Custom Applications Section */}
        <section className="py-20 px-4 md:px-6 lg:px-8 bg-card/30 border-t border-border/50">
          <div className="max-w-6xl mx-auto">
            <FadeIn>
              <div className="mb-12">
                <h2 className="text-4xl font-bold text-foreground mb-4">
                  Custom Application Development for Real Business Operations
                </h2>
                <p className="text-lg text-foreground/70 text-balance leading-relaxed">
                  Many businesses outgrow spreadsheets, fragmented tools, manual approvals, and disconnected workflows. Custom application development gives businesses a way to create software that matches how their operations actually work. Instead of forcing your business into a platform, we build a platform around your business.
                </p>
              </div>
            </FadeIn>
          </div>
        </section>

        {/* What Custom Applications Can Include */}
        <section className="py-20 px-4 md:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <FadeIn>
              <h2 className="text-3xl font-bold text-foreground mb-12 text-center">
                What Custom Application Development Can Include
              </h2>
            </FadeIn>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                { title: 'Internal Business Applications', desc: 'Operations management, inventory tracking, project management, resource scheduling, and process control' },
                { title: 'Workflow and Process Management Apps', desc: 'Request submission, intelligent routing, approval workflows, and execution with audit trails' },
                { title: 'Dashboards and Reporting Applications', desc: 'Real-time dashboards, KPI tracking, business intelligence, and operational visibility' },
                { title: 'Customer, Vendor, and Partner Portals', desc: 'Self-service applications for clients and partners to manage accounts, track status, and collaborate' },
                { title: 'Operations and Back-Office Systems', desc: 'Finance, expense management, procurement, invoice processing, and financial controls' },
                { title: 'Connected Business Applications', desc: 'Multi-user systems integrated with CRM, ERP, accounting software, and other platforms' },
              ].map((item, i) => (
                <FadeIn key={i} delay={0.05 * i}>
                  <div className="p-6 rounded-lg border border-border/50 bg-card/50 hover:border-primary/30 transition-colors">
                    <h3 className="font-semibold text-foreground mb-2">{item.title}</h3>
                    <p className="text-foreground/70 text-sm">{item.desc}</p>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </section>

        {/* Problems Solved */}
        <section className="py-20 px-4 md:px-6 lg:px-8 bg-card/30 border-y border-border/50">
          <div className="max-w-6xl mx-auto">
            <FadeIn>
              <h2 className="text-3xl font-bold text-foreground mb-12 text-center">
                Common Business Problems a Custom Application Can Solve
              </h2>
            </FadeIn>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {problemsSolved.map((problem, i) => (
                <FadeIn key={i} delay={0.05 * i}>
                  <div className="p-6 rounded-lg border border-border/50 bg-background/50">
                    <problem.icon className="h-10 w-10 text-primary mb-4" />
                    <h3 className="font-semibold text-foreground mb-3">{problem.title}</h3>
                    <p className="text-foreground/70 text-sm leading-relaxed">{problem.description}</p>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </section>

        {/* Benefits */}
        <section className="py-20 px-4 md:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <FadeIn>
              <h2 className="text-3xl font-bold text-foreground mb-12 text-center">
                Benefits of Custom Application Development
              </h2>
            </FadeIn>

            <div className="space-y-4">
              {benefits.map((benefit, i) => (
                <FadeIn key={i} delay={0.05 * i}>
                  <div className="flex gap-4 items-start p-4 rounded-lg border border-border/30 bg-card/30">
                    <CheckCircle2 className="h-6 w-6 text-primary flex-shrink-0 mt-0.5" />
                    <p className="text-foreground/80 leading-relaxed">{benefit}</p>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </section>

        {/* Types of Applications */}
        <section className="py-20 px-4 md:px-6 lg:px-8 bg-card/30 border-y border-border/50">
          <div className="max-w-6xl mx-auto">
            <FadeIn>
              <h2 className="text-3xl font-bold text-foreground mb-12 text-center">
                Types of Custom Applications We Build
              </h2>
            </FadeIn>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {applicationTypes.map((app, i) => (
                <FadeIn key={i} delay={0.05 * i}>
                  <div className="p-6 rounded-lg border border-border/50 bg-background/50 hover:border-primary/30 transition-colors">
                    <div className="flex items-start gap-4">
                      <app.icon className="h-8 w-8 text-primary flex-shrink-0 mt-1" />
                      <div>
                        <h3 className="font-semibold text-foreground mb-2">{app.title}</h3>
                        <p className="text-foreground/70 text-sm leading-relaxed">{app.description}</p>
                      </div>
                    </div>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </section>

        {/* Our Approach */}
        <section className="py-20 px-4 md:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <FadeIn>
              <h2 className="text-3xl font-bold text-foreground mb-12 text-center">
                Our Approach to Custom Application Development
              </h2>
            </FadeIn>

            <div className="space-y-4">
              {[
                { step: 'Start with the Workflow', desc: 'We understand your current process, pain points, and ideal outcomes before designing anything.' },
                { step: 'Define Users, Actions, and Logic', desc: 'Clear specification of who uses the app, what they do, what decisions get made, and how data flows.' },
                { step: 'Design for Usability and Adoption', desc: 'User experience design focused on adoption. Your team needs to actually use the application.' },
                { step: 'Build with Integrations in Mind', desc: 'Applications designed to connect cleanly with your existing systems—CRM, ERP, accounting, custom tools.' },
                { step: 'Support Phased Implementation', desc: 'Core features first, additional features as you scale. Your application grows with your business.' },
              ].map((item, i) => (
                <FadeIn key={i} delay={0.05 * i}>
                  <div className="p-6 rounded-lg border border-border/30 bg-card/50">
                    <div className="flex gap-4">
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/20 flex-shrink-0">
                        <span className="text-sm font-semibold text-primary">{i + 1}</span>
                      </div>
                      <div>
                        <h3 className="font-semibold text-foreground mb-2">{item.step}</h3>
                        <p className="text-foreground/70 text-sm">{item.desc}</p>
                      </div>
                    </div>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </section>

        {/* Who This Is For */}
        <section className="py-20 px-4 md:px-6 lg:px-8 bg-card/30 border-y border-border/50">
          <div className="max-w-4xl mx-auto">
            <FadeIn>
              <h2 className="text-3xl font-bold text-foreground mb-6 text-center">
                Who This Service Is For
              </h2>
              <p className="text-lg text-foreground/70 text-center mb-12 text-balance leading-relaxed">
                Custom application development is a strong fit for businesses that need a tailored application to support a critical workflow, improve visibility, and reduce operational friction. This service works for teams of any size that have specific operational needs that generic platforms don't address.
              </p>
            </FadeIn>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                'Operations-heavy businesses with complex workflows',
                'Companies managing approvals or multi-step processes',
                'Teams replacing spreadsheet-driven operations',
                'Businesses needing custom client, vendor, or internal portals',
                'Leadership teams that need better reporting and operational control',
                'Companies growing faster than their current tools can support',
              ].map((fit, i) => (
                <FadeIn key={i} delay={0.05 * i}>
                  <div className="flex gap-3 items-start p-4 rounded-lg border border-border/30 bg-background/50">
                    <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                    <span className="text-foreground/80">{fit}</span>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="py-20 px-4 md:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <FadeIn>
              <h2 className="text-3xl font-bold text-foreground mb-12 text-center">
                Frequently Asked Questions
              </h2>
            </FadeIn>

            <div className="space-y-4">
              {faqs.map((faq, i) => (
                <FadeIn key={i} delay={0.05 * i}>
                  <details className="group p-6 rounded-lg border border-border/30 bg-card/50 cursor-pointer hover:border-primary/30 transition-colors">
                    <summary className="flex items-start justify-between font-semibold text-foreground">
                      {faq.question}
                      <span className="group-open:rotate-180 transition-transform">▼</span>
                    </summary>
                    <p className="mt-4 text-foreground/70 text-sm leading-relaxed">{faq.answer}</p>
                  </details>
                </FadeIn>
              ))}
            </div>
          </div>
        </section>

        {/* Related Services */}
        <section className="py-20 px-4 md:px-6 lg:px-8 bg-card/30 border-t border-border/50">
          <div className="max-w-6xl mx-auto">
            <FadeIn>
              <h2 className="text-3xl font-bold text-foreground mb-12 text-center">
                Related Services
              </h2>
            </FadeIn>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {relatedServices.map((service, i) => (
                <FadeIn key={i} delay={0.05 * i}>
                  <Link href={service.href} className="p-6 rounded-lg border border-border/50 bg-background/50 hover:border-primary/30 hover:bg-card/50 transition-all group">
                    <div className="flex items-center justify-between">
                      <span className="font-semibold text-foreground group-hover:text-primary transition-colors">{service.title}</span>
                      <ArrowRight className="h-4 w-4 text-foreground/40 group-hover:text-primary transition-colors" />
                    </div>
                  </Link>
                </FadeIn>
              ))}
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="py-20 px-4 md:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <FadeIn>
              <h2 className="text-4xl font-bold text-foreground mb-6 text-balance leading-tight">
                Need a Business Application Built Around How Your Company Actually Works?
              </h2>
              <p className="text-lg text-foreground/70 mb-12 text-balance leading-relaxed">
                Replace spreadsheets, disconnected tools, and generic software with a tailored application that supports real workflows and long-term growth. Let's talk about what you need and how custom application development can help.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/qualify?type=custom-application" className="inline-flex items-center justify-center px-8 py-4 bg-primary text-primary-foreground font-semibold rounded-lg hover:bg-primary/90 transition-all duration-200">
                  Book a Strategy Call
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
                <Link href="#contact" className="inline-flex items-center justify-center px-8 py-4 border-2 border-primary text-primary font-semibold rounded-lg hover:bg-primary/5 transition-all duration-200">
                  Discuss Your Application
                </Link>
              </div>
            </FadeIn>
          </div>
        </section>
      </main>
    </>
  )
}
