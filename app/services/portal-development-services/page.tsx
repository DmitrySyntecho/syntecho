import Link from 'next/link'
import type { Metadata } from 'next'
import { LogIn, Users, FileText, Zap, Shield, TrendingUp, CheckCircle2, AlertCircle, BarChart3, Clock, Workflow, Lock, Code, Database, ArrowRight } from 'lucide-react'
import { FadeIn } from '@/components/fade-in'

export const metadata: Metadata = {
  alternates: {
    canonical: 'https://syntecho.com/services/portal-development-services/',
  },
  title: 'Portal Development Services | Custom Business Portals | Syntecho',
  description: 'Syntecho provides portal development services for businesses that need custom client, vendor, partner, employee, and operational portals with workflows, integrations, dashboards, and secure user access.',
  keywords: 'portal development services, portal development company, custom portal development, portal development solutions, web portal development services, custom portal development company, enterprise portal development, portal software development, portal application development',
  openGraph: {
    title: 'Portal Development Services for Custom Business Portals | Syntecho',
    description: 'Build custom portals for clients, vendors, partners, and employees. Centralize workflows, approvals, document management, and secure user access.',
    type: 'website',
  },
}

const portalTypes = [
  {
    icon: Users,
    title: 'Client Portals',
    description: 'Self-service portals where clients track orders, manage accounts, submit requests, view status, access documents, and communicate with your team—improving satisfaction while reducing support costs.',
  },
  {
    icon: Database,
    title: 'Vendor & Partner Portals',
    description: 'Collaboration platforms for vendors, suppliers, and partners. Order management, supply chain visibility, compliance documentation, performance metrics, and real-time communication.',
  },
  {
    icon: Shield,
    title: 'Employee Portals',
    description: 'Internal portals for teams to access company information, submit requests, approve workflows, view performance data, manage schedules, and collaborate on projects.',
  },
  {
    icon: FileText,
    title: 'Vendor Onboarding Portals',
    description: 'Structured workflows for vendor registration, compliance, documentation, and verification—automating onboarding and reducing manual coordination.',
  },
  {
    icon: CheckCircle2,
    title: 'Operational Portals',
    description: 'Internal systems for operations teams to manage requests, approvals, task assignment, status tracking, document collection, and workflow execution.',
  },
  {
    icon: BarChart3,
    title: 'Dashboard & Analytics Portals',
    description: 'Custom dashboards pulling data from multiple systems. Real-time KPIs, business intelligence, operational metrics, and executive reporting in one secure place.',
  },
]

const benefits = [
  'Better user experience replacing email, spreadsheets, and scattered tools with a centralized, purpose-built system',
  'Better operational control through structured workflows, approvals, permissions, and process enforcement',
  'Better visibility with unified dashboards, status tracking, and real-time operational data',
  'Better scalability supporting growing user bases, complex workflows, and system integrations without proportional manual effort',
  'Better system alignment integrating with ERP, CRM, accounting, and operational systems so the portal connects to real business data',
  'Better security with role-based access, secure authentication, audit trails, and compliance-ready user management',
]

const useCases = [
  {
    title: 'Client Onboarding & Request Tracking',
    description: 'Clients log in to submit applications, track approval status, upload documents, and access onboarding resources. The business manages workflows and tracks progress in one system.',
  },
  {
    title: 'Vendor Management & Compliance',
    description: 'Vendors complete compliance documentation, access performance reports, submit invoices, and communicate through a central portal—reducing manual coordination.',
  },
  {
    title: 'Partner Access & Commission Workflows',
    description: 'Partners track sales, view commissions, access marketing materials, and submit claims through a secure portal with integrated calculation and reporting.',
  },
  {
    title: 'Internal Approval Workflows',
    description: 'Employees submit requests (expenses, time off, purchases), workflows route to approvers, status updates appear in real-time, and approvals are logged and auditable.',
  },
  {
    title: 'Document Collection & Management',
    description: 'Users upload documents, store them securely, assign access permissions, track versions, and maintain audit trails—replacing email attachments and shared drives.',
  },
  {
    title: 'Multi-User Business Process Management',
    description: 'Complex workflows involving multiple user groups, roles, permissions, communications, and approvals—all coordinated through the portal instead of email and spreadsheets.',
  },
]

const approach = [
  {
    step: 'Define User Types & Permissions',
    description: 'Understand who accesses the portal, what they can see and do, and what approvals or actions require escalation. Design role-based access control.',
  },
  {
    step: 'Map the Workflow',
    description: 'Document how users interact with the portal—what they submit, who approves, what notifications happen, and how data flows through the business.',
  },
  {
    step: 'Design for Usability & Clarity',
    description: 'Build interfaces optimized for each user type. Simple dashboards, clear forms, obvious next steps, and intuitive navigation.',
  },
  {
    step: 'Build Around the Business System',
    description: 'Integrate the portal with ERP, CRM, accounting systems, and databases so portal activity connects to real operational data.',
  },
  {
    step: 'Support Secure & Scalable Growth',
    description: 'Implement secure authentication, role management, audit trails, and infrastructure that scales as user volume and portal complexity grow.',
  },
]

const relatedServices = [
  { title: 'Custom Application Development', href: '/services/custom-application-development' },
  { title: 'Custom Software Development Services', href: '/services/custom-software-development-services' },
  { title: 'Software Development Consulting', href: '/services/software-development-consulting' },
  { title: 'Odoo Consulting', href: '/services/odoo-consulting' },
  { title: 'Odoo Integration Services', href: '/services/odoo-integration-services' },
  { title: 'API Integration Services', href: '/services/api-integration-services' },
  { title: 'AI Automation Services', href: '/services/ai-automation-services' },
]

const faqs = [
  {
    question: 'What is a custom business portal?',
    answer: 'A custom business portal is a secure web application where specific users (clients, vendors, partners, or employees) log in to complete tasks, access information, submit data, track status, and interact with your business through structured workflows. Unlike a generic website, portals are role-based, permission-controlled, and deeply integrated with your business operations.',
  },
  {
    question: 'What kinds of portals can you build?',
    answer: 'We build client onboarding portals, vendor management portals, partner access portals, employee workflow portals, operational management systems, approval workflow platforms, dashboard and analytics portals, and more. Each is customized to your specific user types, workflows, and business processes.',
  },
  {
    question: 'Can a portal connect with our existing systems?',
    answer: 'Yes. Portals should integrate with your ERP, CRM, accounting, and operational systems so portal activity drives real business processes. We design integrations that keep data synchronized, automate workflows, and ensure the portal connects to your actual business system.',
  },
  {
    question: 'What is the difference between a portal and a regular web application?',
    answer: 'A portal is a multi-user web application with role-based access and login. Users access different features and data based on their permissions. A portal is designed around user workflows and integrations with business systems. A web application is broader and could be anything from an e-commerce site to an internal tool.',
  },
  {
    question: 'Can a portal include document uploads, approvals, and dashboards?',
    answer: 'Yes. Custom portals can include secure document upload and storage, approval workflows with multiple routing options, real-time status tracking, custom dashboards pulling data from multiple systems, and any other workflow or reporting features your business needs.',
  },
  {
    question: 'Do you build portals for internal teams and outside users?',
    answer: 'Yes, we build both. Internal portals serve employees for approvals, operational management, and data access. External portals serve clients, vendors, or partners. Many portals include both internal and external users with different permissions and workflows.',
  },
]

export default function PortalDevelopmentPage() {
  return (
    <main className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative pt-24 pb-16 px-4">
        <div className="max-w-4xl mx-auto">
          <FadeIn>
            <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-6 text-balance leading-tight">
              Portal Development Services for Custom Business Portals
            </h1>
          </FadeIn>

          <FadeIn delay={0.1}>
            <p className="text-xl text-foreground/70 mb-8 text-balance leading-relaxed">
              We design and build custom portals for clients, vendors, partners, employees, and operations teams so businesses can centralize communication, workflows, records, approvals, and self-service access in one secure system.
            </p>
          </FadeIn>

          {/* Hero Support Points */}
          <FadeIn delay={0.2}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-10">
              {[
                'Secure portal access by user type',
                'Centralize communication, documents, and requests',
                'Build custom workflows, dashboards, and approvals',
                'Connect portals to ERP, CRM, and other systems',
                'Reduce manual coordination and operational friction',
              ].map((point) => (
                <div key={point} className="flex gap-3 items-start">
                  <CheckCircle2 size={20} className="text-primary flex-shrink-0 mt-0.5" />
                  <p className="text-foreground/80">{point}</p>
                </div>
              ))}
            </div>
          </FadeIn>

          {/* CTAs */}
          <FadeIn delay={0.3}>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/qualify?type=portal-development"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-primary text-primary-foreground font-semibold rounded-lg hover:bg-primary/90 transition-colors duration-200"
              >
                <Zap size={18} />
                Book a Strategy Call
              </Link>
              <Link
                href="/qualify?type=portal-development"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 border border-border text-foreground font-semibold rounded-lg hover:bg-background/50 transition-colors duration-200"
              >
                Discuss Your Portal Project
                <ArrowRight size={18} />
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Section: Real Workflows */}
      <section className="py-16 px-4 bg-card/30">
        <div className="max-w-4xl mx-auto">
          <FadeIn>
            <h2 className="text-3xl font-bold text-foreground mb-6 text-balance">
              Custom Portal Development Built Around Real Workflows
            </h2>
            <p className="text-lg text-foreground/70 leading-relaxed mb-6">
              Many businesses manage client communication, vendor coordination, onboarding, approvals, document collection, and status tracking through email, spreadsheets, shared drives, and disconnected tools. This creates scattered information, manual coordination, inconsistent processes, and limited visibility.
            </p>
            <p className="text-lg text-foreground/70 leading-relaxed">
              A custom portal creates a single place where users can log in, complete tasks, submit information, track progress, and interact with your business through a structured workflow. The portal replaces email and spreadsheets with centralized management, enforces process consistency, provides real-time visibility, and scales with your business.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Section: Portal Types */}
      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <FadeIn>
            <h2 className="text-3xl font-bold text-foreground mb-12 text-balance">
              Types of Portals We Build
            </h2>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {portalTypes.map((type, index) => (
              <FadeIn key={type.title} delay={0.05 * (index + 1)}>
                <div className="bg-card rounded-lg border border-border p-6">
                  <div className="flex gap-4 items-start">
                    <type.icon size={24} className="text-primary flex-shrink-0 mt-1" />
                    <div>
                      <h3 className="font-semibold text-foreground mb-2">{type.title}</h3>
                      <p className="text-sm text-foreground/70 leading-relaxed">{type.description}</p>
                    </div>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Section: What's Included */}
      <section className="py-16 px-4 bg-card/30">
        <div className="max-w-4xl mx-auto">
          <FadeIn>
            <h2 className="text-3xl font-bold text-foreground mb-6 text-balance">
              What Portal Development Services Can Include
            </h2>
            <p className="text-lg text-foreground/70 leading-relaxed mb-8">
              Portal development services can include multiple components tailored to your business needs:
            </p>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              'Secure login and role-based access control',
              'Custom dashboards and real-time status tracking',
              'Forms, submissions, and data collection workflows',
              'Document upload, storage, and record access',
              'Approval workflows with multi-step routing',
              'System integrations connecting to ERP, CRM, and databases',
            ].map((item, index) => (
              <FadeIn key={item} delay={0.05 * (index + 1)}>
                <div className="flex gap-3 items-start p-4 bg-background rounded-lg border border-border/50">
                  <Zap size={18} className="text-primary flex-shrink-0 mt-0.5" />
                  <p className="text-foreground/80">{item}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Section: Use Cases */}
      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <FadeIn>
            <h2 className="text-3xl font-bold text-foreground mb-12 text-balance">
              Common Use Cases for Custom Portal Development
            </h2>
          </FadeIn>

          <div className="space-y-6">
            {useCases.map((useCase, index) => (
              <FadeIn key={useCase.title} delay={0.05 * (index + 1)}>
                <div className="bg-card rounded-lg border border-border p-6">
                  <h3 className="font-semibold text-foreground text-lg mb-2">{useCase.title}</h3>
                  <p className="text-foreground/70 leading-relaxed">{useCase.description}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Section: Benefits */}
      <section className="py-16 px-4 bg-card/30">
        <div className="max-w-4xl mx-auto">
          <FadeIn>
            <h2 className="text-3xl font-bold text-foreground mb-12 text-balance">
              Benefits of Portal Development Services
            </h2>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {benefits.map((benefit, index) => (
              <FadeIn key={benefit} delay={0.05 * (index + 1)}>
                <div className="flex gap-4 items-start p-6 bg-background rounded-lg border border-border/50">
                  <Shield size={20} className="text-primary flex-shrink-0 mt-0.5" />
                  <p className="text-foreground/80 leading-relaxed">{benefit}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Section: Our Approach */}
      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <FadeIn>
            <h2 className="text-3xl font-bold text-foreground mb-12 text-balance">
              Our Approach to Portal Development
            </h2>
          </FadeIn>

          <div className="space-y-4">
            {approach.map((step, index) => (
              <FadeIn key={step.step} delay={0.05 * (index + 1)}>
                <div className="flex gap-6 items-start">
                  <div className="flex-shrink-0">
                    <div className="flex items-center justify-center h-10 w-10 rounded-full bg-primary/20 border border-primary/30">
                      <span className="text-sm font-semibold text-primary">{index + 1}</span>
                    </div>
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-foreground mb-2">{step.step}</h3>
                    <p className="text-foreground/70 leading-relaxed">{step.description}</p>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Section: Related Services */}
      <section className="py-16 px-4 bg-card/30">
        <div className="max-w-4xl mx-auto">
          <FadeIn>
            <h2 className="text-3xl font-bold text-foreground mb-8">Related Services</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {relatedServices.map((service) => (
                <Link
                  key={service.href}
                  href={service.href}
                  className="p-4 rounded-lg border border-border/50 hover:border-primary/30 hover:bg-primary/5 transition-all duration-200 group"
                >
                  <p className="text-foreground group-hover:text-primary font-medium flex items-center gap-2 transition-colors">
                    {service.title}
                    <ArrowRight size={16} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                  </p>
                </Link>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Section: Who This Is For */}
      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <FadeIn>
            <h2 className="text-3xl font-bold text-foreground mb-6 text-balance">
              Who This Service Is For
            </h2>
            <p className="text-lg text-foreground/70 leading-relaxed mb-8">
              Portal development services are ideal for businesses that need a secure, structured way for users to interact with workflows, records, approvals, communication, and business processes. This includes:
            </p>
          </FadeIn>

          <FadeIn delay={0.1}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                'Businesses onboarding clients or vendors at scale',
                'Companies managing complex partner relationships',
                'Organizations with approval-heavy workflows',
                'Teams needing self-service user experiences',
                'Businesses with too much portal work happening through email and spreadsheets',
                'Companies needing secure access, document collection, and workflow visibility',
              ].map((item) => (
                <div key={item} className="flex gap-3 items-start p-4 bg-card rounded-lg border border-border/50">
                  <CheckCircle2 size={18} className="text-primary flex-shrink-0 mt-0.5" />
                  <p className="text-foreground/80 text-sm">{item}</p>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Section: FAQ */}
      <section className="py-16 px-4 bg-card/30">
        <div className="max-w-4xl mx-auto">
          <FadeIn>
            <h2 className="text-3xl font-bold text-foreground mb-12 text-balance">
              Frequently Asked Questions
            </h2>
          </FadeIn>

          <div className="space-y-6">
            {faqs.map((faq, index) => (
              <FadeIn key={faq.question} delay={0.05 * (index + 1)}>
                <div className="bg-background rounded-lg border border-border p-6">
                  <h3 className="font-semibold text-foreground text-lg mb-3">{faq.question}</h3>
                  <p className="text-foreground/70 leading-relaxed">{faq.answer}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <FadeIn>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6 text-balance">
              Need a Portal That Makes It Easier for Users to Work With Your Business?
            </h2>
            <p className="text-lg text-foreground/70 mb-10 text-balance leading-relaxed">
              Replace scattered tools and manual processes with a structured, scalable portal experience that centralizes communication, workflows, approvals, and visibility.
            </p>
          </FadeIn>

          <FadeIn delay={0.1}>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/qualify?type=portal-development"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-primary text-primary-foreground font-semibold rounded-lg hover:bg-primary/90 transition-colors duration-200"
              >
                <Zap size={18} />
                Book a Strategy Call
              </Link>
              <Link
                href="/qualify?type=portal-development"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 border border-border text-foreground font-semibold rounded-lg hover:bg-background/50 transition-colors duration-200"
              >
                Discuss Your Portal Project
                <ArrowRight size={18} />
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>
    </main>
  )
}
