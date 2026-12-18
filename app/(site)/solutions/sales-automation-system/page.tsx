import Link from 'next/link'
import type { Metadata } from 'next'
import { PageHero } from '@/components/redesign/kit/page-hero'
import { Section, FeatureGrid, Split, CheckList, Steps, CtaBand, CtaLink } from '@/components/redesign/kit/blocks'
import { FaqList } from '@/components/redesign/kit/faq'
import { Reveal } from '@/components/redesign/motion'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/solutions/sales-automation-system',
  },
  title: 'Sales Automation System | Revenue Operations Platform | Syntecho',
  description: 'Custom sales automation platform for pipeline management, revenue operations, and deal acceleration. Build your competitive advantage in sales execution.',
  keywords: 'sales automation system, sales automation platform, revenue operations, pipeline management, sales enablement, deal acceleration, sales efficiency',
  openGraph: {
    images: ogImage('Sales Automation System | Revenue Operations Platform | Syntecho', '/solutions/sales-automation-system'),
    title: 'Sales Automation System | Revenue Operations Platform | Syntecho',
    description: 'Custom sales automation platform for revenue operations and deal acceleration. Reduce sales cycle length and improve forecast accuracy.',
    type: 'website',
  },
}

const lk = 'text-[color:var(--rd-accent)] underline-offset-4 hover:underline'
const b = (t: string) => <strong className="font-medium" style={{ color: 'var(--rd-text)' }}>{t}</strong>

export default function SalesAutomationSystem() {
  return (
    <main>
      <PageHero
        title="Sales Automation System: Revenue Operations Platform for Enterprise Growth"
        description="A custom sales automation platform designed to streamline pipeline management, accelerate deal velocity, and drive revenue operations efficiency. Our sales automation systems reduce manual work, improve forecast accuracy, and give your sales leadership real-time visibility into revenue opportunities."
        cta={{ label: 'Get Cost Estimate', href: '/tools/software-cost-calculator' }}
        secondary={{ label: 'Contact Our Sales Experts', href: '/contact' }}
        scene="sales"
      />

      <Split tone="white" title="What is a Sales Automation System?" scene="sales" flip>
        <p>A sales automation system is a custom-built revenue operations platform that automates repetitive sales tasks, manages complex deal workflows, and provides unified visibility into your entire pipeline. Unlike off-the-shelf CRM systems that force you into generic workflows, a custom sales automation system is engineered around how your sales organization actually works — your process, your terminology, your approval workflows, and your revenue model.</p>
        <p>Sales automation systems eliminate the manual data entry, spreadsheet tracking, and email-based deal management that slow down your sales team. They create a single source of truth for pipeline data, automate revenue forecasting, and ensure consistent follow-up across all deals.</p>
      </Split>

      <Section tone="paper" title="Benefits of Sales Automation Systems">
        <FeatureGrid
          cols={4}
          items={[
            { title: 'Shorter Sales Cycles', description: 'Automated workflows and reminders ensure no opportunity falls through the cracks, accelerating deal closure.' },
            { title: 'Improved Forecast Accuracy', description: 'Real-time pipeline data and automated tracking eliminate guesswork in revenue forecasting.' },
            { title: 'Faster Deal Velocity', description: 'Automation removes bottlenecks in quote generation, approval workflows, and contract management.' },
            { title: 'Better Sales Rep Productivity', description: 'Sales teams spend less time on administrative tasks and more time selling.' },
            { title: 'Enhanced Sales Leadership Visibility', description: 'Dashboards and reports provide real-time insights into pipeline health, rep performance, and revenue trajectory.' },
            { title: 'Consistent Sales Process', description: 'Standardized workflows ensure every deal follows your best practices.' },
            { title: 'Commission Accuracy', description: 'Automated commission calculation eliminates disputes and accelerates payouts.' },
            { title: 'Revenue Predictability', description: 'Better pipeline management leads to more predictable revenue and easier forecasting.' },
          ]}
        />
      </Section>

      <Section tone="white" title="Types of Sales Automation Systems We Build">
        <FeatureGrid
          cols={2}
          items={[
            { title: 'Pipeline Management Platforms', description: 'Custom systems for deal tracking, pipeline visualization, and stage automation. Automatically move deals through stages, trigger notifications, and flag stalled opportunities.' },
            { title: 'Revenue Operations Systems', description: 'Comprehensive revenue ops platforms integrating sales, customer success, and finance. Unified revenue recognition, forecasting, and reporting across your entire revenue team.' },
            { title: 'Quote and Proposal Automation', description: 'Systems that generate quotes, proposals, and contracts dynamically based on opportunity details, with e-signature integration and automated approval workflows.' },
            { title: 'Commission and Compensation Engines', description: 'Automated commission calculation systems that handle complex comp structures, accelerators, clawbacks, and multi-tier payouts.' },
            { title: 'Territory and Quota Management', description: 'Systems for territory assignment, quota planning, quota tracking, and performance analytics.' },
            { title: 'Sales Forecast and Analytics Platforms', description: 'Real-time forecasting dashboards, rep performance analytics, opportunity analytics, and revenue predictability tools.' },
            { title: 'Lead Routing and Assignment', description: 'Intelligent lead routing systems that automatically assign inbound leads based on territory, capacity, and skills.' },
            { title: 'Sales Enablement Portals', description: 'Centralized platforms for sales collateral, playbooks, training materials, and competitive battlecards.' },
          ]}
        />
      </Section>

      <Section
        tone="dark"
        title="Sales Automation Implementation Process"
        lead="Building a custom sales automation system requires deep understanding of your sales process, revenue model, and organizational goals. Our implementation approach:"
      >
        <Steps
          items={[
            { title: 'Sales Process Mapping', description: 'We conduct detailed interviews with sales leadership, reps, and finance to understand your current process, pain points, and desired workflows.' },
            { title: 'System Architecture Design', description: 'We design a platform architecture around your specific needs — pipeline model, deal stages, approval workflows, integrations, and reporting requirements.' },
            { title: 'Integration Planning', description: <>We integrate with your existing CRM, ERP, accounting software, e-signature platforms, and communication tools via API integration for unified data flow.</> },
            { title: 'Data Migration', description: 'We migrate historical pipeline and customer data into the new system with data quality validation.' },
            { title: 'Workflow Configuration', description: 'We configure automation rules, notifications, and workflows specific to your sales process.' },
            { title: 'Training and Adoption', description: 'We provide comprehensive training to sales leadership and reps, with ongoing support during rollout.' },
            { title: 'Ongoing Optimization', description: 'We monitor system usage and continuously optimize based on feedback and evolving business needs.' },
          ]}
        />
      </Section>

      <Section tone="white" title="Sales Automation Use Cases">
        <CheckList
          cols={1}
          items={[
            <>{b('SaaS Companies:')} Complex multi-year contracts, expansion revenue tracking, usage-based billing, and customer health scoring.</>,
            <>{b('Enterprise Sales Organizations:')} Large deal management, complex approval workflows, multi-stakeholder tracking, and forecasting at scale.</>,
            <>{b('Professional Services:')} Engagement management, resource allocation, time tracking, and project profitability analysis.</>,
            <>{b('Sales-Driven Organizations:')} High-volume transactional sales, lead routing, rep performance tracking, and commission management.</>,
            <>{b('Revenue Operations Transformation:')} Organizations consolidating sales, customer success, and finance functions into unified revenue operations.</>,
          ]}
        />
      </Section>

      <Split tone="paper" title="Sales Automation vs. Off-the-Shelf CRM" scene="compare">
        <p>Most companies start with off-the-shelf CRM platforms like Salesforce or HubSpot. These tools are excellent for basic customer relationship management, but they often require significant workarounds to match your specific sales process. A <Link href="/services/custom-software-development-services" className={lk}>custom sales automation system</Link> is purpose-built around your exact workflows, commission structures, and business model.</p>
        <p>Off-the-shelf CRMs are generic. Custom sales automation is specific. The result is faster implementation, higher adoption rates, and better ROI. See our detailed comparison in our <Link href="/comparisons/custom-software-vs-saas" className={lk}>Custom Software vs. SaaS guide</Link>.</p>
      </Split>

      <section className="rd rd-white py-24 md:py-28">
        <div className="rd-container grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <Reveal from="left" className="flex flex-col gap-5 lg:sticky lg:top-32 lg:self-start">
            <span className="rd-kicker">
              <span className="rd-shard" aria-hidden="true" />
              FAQ
            </span>
            <h2 className="rd-h2">FAQ: Sales Automation Systems</h2>
          </Reveal>
          <FaqList
            items={[
              { q: 'How much does a sales automation system cost?', a: <>Sales automation system costs vary based on complexity, integrations, and team size. Enterprise systems typically range from $150K–$500K+ in development costs, with ongoing maintenance and enhancement budgets. See our <Link href="/resources/custom-software-development-cost" className={lk}>detailed software development cost guide</Link> for pricing information.</> },
              { q: 'How long does it take to build a sales automation system?', a: 'Implementation timelines typically range from 4–8 months for a comprehensive sales automation system. This includes discovery, design, development, integration, testing, and training. Complex multi-tier systems may take longer.' },
              { q: 'Can you integrate a sales automation system with Salesforce?', a: "Yes. We commonly build sales automation systems that integrate with Salesforce, using the Salesforce API for real-time data synchronization. We can also build systems to replace Salesforce entirely if your custom needs aren't met by the platform." },
              { q: 'What systems should a sales automation system integrate with?', a: <>A comprehensive sales automation system typically integrates with: CRM (Salesforce, HubSpot), accounting/billing (QuickBooks, NetSuite, Xero), e-signature (DocuSign, Ironclad), communication platforms (Slack, email), business intelligence tools, and ERP systems. See our <Link href="/services/api-integration-services" className={lk}>API Integration Services</Link> for details on connecting your tech stack.</> },
              { q: 'How do you ensure sales adoption of a new sales automation system?', a: 'Sales adoption requires: (1) Building workflows around how reps actually work, not forcing them into new processes; (2) Minimizing data entry through automation and integrations; (3) Providing clear ROI — showing reps how the system saves them time; (4) Comprehensive training and ongoing support; (5) Leadership buy-in and accountability for usage.' },
              { q: 'Can you build a sales automation system that handles commission calculations?', a: 'Yes. We build custom commission calculation engines that handle simple and complex comp structures, including multi-tier accelerators, clawbacks, splits, and special incentives. Commission systems integrate with accounting and payroll for seamless compensation management.' },
            ]}
          />
        </div>
      </section>

      <section className="rd rd-paper py-16 md:py-20">
        <div className="rd-container flex flex-col gap-3 text-[15px]" style={{ color: 'var(--rd-text-2)' }}>
          <p>
            <span className="font-mono text-[12px]" style={{ color: 'var(--rd-text-3)' }}>Related: </span>
            <Link href="/resources/custom-software-development-cost" className={lk}>Software Development Cost</Link> | <Link href="/comparisons/custom-software-vs-saas" className={lk}>Custom Software vs. SaaS</Link> | <Link href="/solutions/operations-management-system" className={lk}>Operations Management System</Link> | <Link href="/services/custom-software-development-services" className={lk}>Custom Software Development</Link> | <Link href="/solutions/erp-system-implementation" className={lk}>ERP System Implementation</Link>
          </p>
          <p className="text-[13px]" style={{ color: 'var(--rd-text-3)' }}>
            Syntecho is a <Link href="/" className={lk}>custom software development company</Link> specializing in sales automation systems and revenue operations platforms.
          </p>
        </div>
      </section>

      <CtaBand
        title="Next Steps: Build Your Sales Automation System"
        text="If your sales organization is struggling with manual processes, pipeline visibility, or forecasting accuracy, a custom sales automation system can transform your revenue operations. Start with a free assessment to understand your specific needs and opportunities."
        action={<CtaLink href="/tools/software-cost-calculator">Get Cost Estimate</CtaLink>}
        secondary={{ label: 'Contact Our Sales Experts', href: '/contact' }}
      />
    </main>
  )
}
