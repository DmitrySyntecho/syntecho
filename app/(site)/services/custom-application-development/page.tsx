import type { Metadata } from 'next'
import { HeroWithAnimation } from '@/components/hero-with-animation'
import { Section, FeatureGrid, CheckList, Steps, CtaBand, CtaLink } from '@/components/redesign/kit/blocks'
import { FaqList } from '@/components/redesign/kit/faq'
import { Reveal } from '@/components/redesign/motion'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/services/custom-application-development',
  },
  title: 'Custom Application Development Services | Syntecho',
  description: 'Syntecho builds custom web and business applications, workflow systems, internal tools, and portals tailored to how your business actually operates.',
  keywords: 'custom application development, custom application development company, custom application development services, custom application development solutions, custom application development company usa, custom application software development, application development services, business application development services, custom app development company',
  openGraph: {
    images: ogImage('Custom Application Development Services for Tailored Business Software | Syntecho', '/services/custom-application-development'),
    title: 'Custom Application Development Services for Tailored Business Software | Syntecho',
    description: 'Build custom applications tailored to your business workflows, processes, and operations. Replace spreadsheets and disconnected tools with connected business software.',
    type: 'website',
  },
}

const problemsSolved = [
  {
    title: 'Work Lives in Spreadsheets',
    description: 'Teams manage operations through unstructured spreadsheets. This creates inconsistency, version control problems, and operational risk.',
  },
  {
    title: 'No Clear Process Structure',
    description: 'Processes depend on people remembering the next step. There\'s no system to enforce workflows, approvals, or accountability.',
  },
  {
    title: 'Systems Don\'t Talk to Each Other',
    description: 'Your CRM, ERP, accounting, and operational tools operate in silos. Data exists in multiple places with inconsistent versions.',
  },
  {
    title: 'No Single Operational Hub',
    description: 'There\'s no unified place to manage activity, track status, or see what\'s happening across your business.',
  },
  {
    title: 'Generic Software Doesn\'t Fit',
    description: 'Off-the-shelf platforms force you into their workflows. You either compromise operations or accept manual workarounds.',
  },
  {
    title: 'Growth Creates Complexity',
    description: 'As you scale, manual processes break. You need operational systems designed to grow with your business.',
  },
]

const applicationTypes = [
  {
    title: 'Internal Operations Systems',
    description: 'Custom applications for resource management, inventory tracking, project coordination, team scheduling, and operational control—built around your specific workflows.',
  },
  {
    title: 'Approval Workflow Applications',
    description: 'Form submission, routing, approvals, and execution—all in one system with full audit trails and notification management.',
  },
  {
    title: 'Client and Customer Portals',
    description: 'Self-service applications where clients track orders, manage accounts, submit requests, and access data—improving satisfaction while reducing support costs.',
  },
  {
    title: 'Vendor and Partner Portals',
    description: 'Applications for vendors, partners, and suppliers to collaborate—supply chain visibility, order management, real-time communication, and performance tracking.',
  },
  {
    title: 'Reporting and Dashboard Applications',
    description: 'Real-time dashboards pulling from multiple systems. KPI tracking, business intelligence, operational visibility, and executive reporting in one unified place.',
  },
  {
    title: 'Field and Service Workflow Apps',
    description: 'Applications for field teams, service coordinators, or mobile workers. Real-time task assignment, location services, photo capture, reporting, and time tracking.',
  },
  {
    title: 'Finance and Back-Office Tools',
    description: 'Expense management, reimbursement tracking, invoice processing, procurement workflows, and financial controls built into custom applications.',
  },
  {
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

      <main>
        <HeroWithAnimation
          title="Custom Application Development Services for Tailored Business Software"
          description="We design and build custom applications that help businesses streamline operations, replace manual workflows, connect systems, and support growth with software built around how the business actually works."
          bullets={[
            'Custom applications built around your exact business logic',
            'Full-stack development from database to user interface',
            'Seamless integration with existing tools and platforms',
            'Ongoing support, maintenance, and feature expansion',
          ]}
          primaryCTA={{ text: 'Get a Free Consultation', href: '/contact' }}
          animationType="code"
        />

        {/* Why Custom Applications Section */}
        <Section
          tone="white"
          title="Custom Application Development for Real Business Operations"
          lead="Many businesses outgrow spreadsheets, fragmented tools, manual approvals, and disconnected workflows. Custom application development gives businesses a way to create software that matches how their operations actually work. Instead of forcing your business into a platform, we build a platform around your business."
        />

        {/* What Custom Applications Can Include */}
        <Section tone="paper" title="What Custom Application Development Can Include">
          <FeatureGrid
            cols={2}
            items={[
              { title: 'Internal Business Applications', desc: 'Operations management, inventory tracking, project management, resource scheduling, and process control' },
              { title: 'Workflow and Process Management Apps', desc: 'Request submission, intelligent routing, approval workflows, and execution with audit trails' },
              { title: 'Dashboards and Reporting Applications', desc: 'Real-time dashboards, KPI tracking, business intelligence, and operational visibility' },
              { title: 'Customer, Vendor, and Partner Portals', desc: 'Self-service applications for clients and partners to manage accounts, track status, and collaborate' },
              { title: 'Operations and Back-Office Systems', desc: 'Finance, expense management, procurement, invoice processing, and financial controls' },
              { title: 'Connected Business Applications', desc: 'Multi-user systems integrated with CRM, ERP, accounting software, and other platforms' },
            ].map((item) => ({ title: item.title, description: item.desc }))}
          />
        </Section>

        {/* Problems Solved */}
        <Section tone="white" title="Common Business Problems a Custom Application Can Solve">
          <FeatureGrid items={problemsSolved.map((problem) => ({ title: problem.title, description: problem.description }))} />
        </Section>

        {/* Benefits */}
        <Section tone="paper" title="Benefits of Custom Application Development">
          <CheckList cols={1} items={benefits} />
        </Section>

        {/* Types of Applications */}
        <Section tone="white" title="Types of Custom Applications We Build">
          <FeatureGrid cols={2} items={applicationTypes.map((app) => ({ title: app.title, description: app.description }))} />
        </Section>

        {/* Our Approach */}
        <Section tone="dark" title="Our Approach to Custom Application Development">
          <Steps
            items={[
              { step: 'Start with the Workflow', desc: 'We understand your current process, pain points, and ideal outcomes before designing anything.' },
              { step: 'Define Users, Actions, and Logic', desc: 'Clear specification of who uses the app, what they do, what decisions get made, and how data flows.' },
              { step: 'Design for Usability and Adoption', desc: 'User experience design focused on adoption. Your team needs to actually use the application.' },
              { step: 'Build with Integrations in Mind', desc: 'Applications designed to connect cleanly with your existing systems—CRM, ERP, accounting, custom tools.' },
              { step: 'Support Phased Implementation', desc: 'Core features first, additional features as you scale. Your application grows with your business.' },
            ].map((item) => ({ title: item.step, description: item.desc }))}
          />
        </Section>

        {/* Who This Is For */}
        <Section
          tone="paper"
          title="Who This Service Is For"
          lead="Custom application development is a strong fit for businesses that need a tailored application to support a critical workflow, improve visibility, and reduce operational friction. This service works for teams of any size that have specific operational needs that generic platforms don't address."
        >
          <CheckList
            items={[
              'Operations-heavy businesses with complex workflows',
              'Companies managing approvals or multi-step processes',
              'Teams replacing spreadsheet-driven operations',
              'Businesses needing custom client, vendor, or internal portals',
              'Leadership teams that need better reporting and operational control',
              'Companies growing faster than their current tools can support',
            ]}
          />
        </Section>

        {/* FAQ */}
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

        {/* Related Services */}
        <Section tone="paper" title="Related Services">
          <FeatureGrid items={relatedServices.map((service) => ({ title: service.title, href: service.href }))} />
        </Section>

        {/* Final CTA */}
        <CtaBand
          title="Need a Business Application Built Around How Your Company Actually Works?"
          text="Replace spreadsheets, disconnected tools, and generic software with a tailored application that supports real workflows and long-term growth. Let's talk about what you need and how custom application development can help."
          action={<CtaLink href="/qualify?type=custom-application">Book a Strategy Call</CtaLink>}
          secondary={{ label: 'Discuss Your Application', href: '#contact' }}
        />
      </main>
    </>
  )
}
