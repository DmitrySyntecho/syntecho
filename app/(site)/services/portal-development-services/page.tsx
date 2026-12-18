import type { Metadata } from 'next'
import { HeroWithAnimation } from '@/components/hero-with-animation'
import { Section, FeatureGrid, CheckList, Split, Steps, CtaBand, CtaLink } from '@/components/redesign/kit/blocks'
import { FaqList } from '@/components/redesign/kit/faq'
import { Reveal } from '@/components/redesign/motion'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/services/portal-development-services',
  },
  title: 'Portal Development Services | Custom Business Portals | Syntecho',
  description: 'Syntecho builds custom client, vendor, partner, and employee portals with integrated workflows, dashboards, and secure role-based user access.',
  keywords: 'portal development services, portal development company, custom portal development, portal development solutions, web portal development services, custom portal development company, enterprise portal development, portal software development, portal application development',
  openGraph: {
    images: ogImage('Portal Development Services for Custom Business Portals | Syntecho', '/services/portal-development-services'),
    title: 'Portal Development Services for Custom Business Portals | Syntecho',
    description: 'Build custom portals for clients, vendors, partners, and employees. Centralize workflows, approvals, document management, and secure user access.',
    type: 'website',
  },
}

const portalTypes = [
  {
    title: 'Client Portals',
    description: 'Self-service portals where clients track orders, manage accounts, submit requests, view status, access documents, and communicate with your team—improving satisfaction while reducing support costs.',
  },
  {
    title: 'Vendor & Partner Portals',
    description: 'Collaboration platforms for vendors, suppliers, and partners. Order management, supply chain visibility, compliance documentation, performance metrics, and real-time communication.',
  },
  {
    title: 'Employee Portals',
    description: 'Internal portals for teams to access company information, submit requests, approve workflows, view performance data, manage schedules, and collaborate on projects.',
  },
  {
    title: 'Vendor Onboarding Portals',
    description: 'Structured workflows for vendor registration, compliance, documentation, and verification—automating onboarding and reducing manual coordination.',
  },
  {
    title: 'Operational Portals',
    description: 'Internal systems for operations teams to manage requests, approvals, task assignment, status tracking, document collection, and workflow execution.',
  },
  {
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
    <main>
      <HeroWithAnimation
        title="Portal Development Services for Custom Business Portals"
        description="We design and build custom portals for clients, vendors, partners, employees, and operations teams so businesses can centralize communication, workflows, records, approvals, and self-service access in one secure system."
        bullets={[
          'Secure role-based access by user type and permission level',
          'Centralize communication, documents, and approval workflows',
          'Custom dashboards, reports, and self-service tools',
          'Integrated with your ERP, CRM, and backend systems',
        ]}
        primaryCTA={{ text: 'Book a Strategy Call', href: '/qualify?type=portal-development' }}
        animationType="web"
      />

      {/* Section: Real Workflows */}
      <Split tone="white" title="Custom Portal Development Built Around Real Workflows" scene="portal">
        <p>
          Many businesses manage client communication, vendor coordination, onboarding, approvals, document collection, and status tracking through email, spreadsheets, shared drives, and disconnected tools. This creates scattered information, manual coordination, inconsistent processes, and limited visibility.
        </p>
        <p>
          A custom portal creates a single place where users can log in, complete tasks, submit information, track progress, and interact with your business through a structured workflow. The portal replaces email and spreadsheets with centralized management, enforces process consistency, provides real-time visibility, and scales with your business.
        </p>
      </Split>

      {/* Section: Portal Types */}
      <Section tone="paper" title="Types of Portals We Build">
        <FeatureGrid items={portalTypes.map((type) => ({ title: type.title, description: type.description }))} />
      </Section>

      {/* Section: What's Included */}
      <Section
        tone="white"
        title="What Portal Development Services Can Include"
        lead="Portal development services can include multiple components tailored to your business needs:"
      >
        <CheckList
          items={[
            'Secure login and role-based access control',
            'Custom dashboards and real-time status tracking',
            'Forms, submissions, and data collection workflows',
            'Document upload, storage, and record access',
            'Approval workflows with multi-step routing',
            'System integrations connecting to ERP, CRM, and databases',
          ]}
        />
      </Section>

      {/* Section: Use Cases */}
      <Section tone="paper" title="Common Use Cases for Custom Portal Development">
        <FeatureGrid items={useCases.map((useCase) => ({ title: useCase.title, description: useCase.description }))} />
      </Section>

      {/* Section: Benefits */}
      <Section tone="white" title="Benefits of Portal Development Services">
        <CheckList items={benefits} />
      </Section>

      {/* Section: Our Approach */}
      <Section tone="dark" title="Our Approach to Portal Development">
        <Steps items={approach.map((step) => ({ title: step.step, description: step.description }))} />
      </Section>

      {/* Section: Related Services */}
      <Section tone="white" title="Related Services">
        <FeatureGrid items={relatedServices.map((service) => ({ title: service.title, href: service.href }))} />
      </Section>

      {/* Section: Who This Is For */}
      <Section
        tone="paper"
        title="Who This Service Is For"
        lead="Portal development services are ideal for businesses that need a secure, structured way for users to interact with workflows, records, approvals, communication, and business processes. This includes:"
      >
        <CheckList
          items={[
            'Businesses onboarding clients or vendors at scale',
            'Companies managing complex partner relationships',
            'Organizations with approval-heavy workflows',
            'Teams needing self-service user experiences',
            'Businesses with too much portal work happening through email and spreadsheets',
            'Companies needing secure access, document collection, and workflow visibility',
          ]}
        />
      </Section>

      {/* Section: FAQ */}
      <section className="rd rd-white py-24 md:py-28">
        <div className="rd-container grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <Reveal from="left" className="flex flex-col gap-5 lg:sticky lg:top-32 lg:self-start">
            <span className="rd-kicker">
              <span className="rd-shard" aria-hidden="true" />
              FAQ
            </span>
            <h2 className="rd-h2">Frequently Asked Questions</h2>
          </Reveal>
          <FaqList schema={false} items={faqs.map((faq) => ({ q: faq.question, a: faq.answer }))} />
        </div>
      </section>

      {/* Final CTA Section */}
      <CtaBand
        title="Need a Portal That Makes It Easier for Users to Work With Your Business?"
        text="Replace scattered tools and manual processes with a structured, scalable portal experience that centralizes communication, workflows, approvals, and visibility."
        action={<CtaLink href="/qualify?type=portal-development">Book a Strategy Call</CtaLink>}
        secondary={{ label: 'Discuss Your Portal Project', href: '/qualify?type=portal-development' }}
      />
    </main>
  )
}
