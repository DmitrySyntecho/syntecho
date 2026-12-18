import Link from 'next/link'
import type { Metadata } from 'next'
import { PageHero } from '@/components/redesign/kit/page-hero'
import { Section, FeatureGrid, Split, CtaBand, CtaLink } from '@/components/redesign/kit/blocks'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  openGraph: {
    title: 'Operations Management System | Syntecho',
    description: 'Custom operations management systems for order fulfillment, scheduling, and logistics automation.',
    url: '/solutions/operations-management-system',
    siteName: 'Syntecho',
    type: 'website',
    images: ogImage('Operations Management System | Syntecho', '/solutions/operations-management-system'),
  },
  alternates: {
    canonical: '/solutions/operations-management-system',
  },
  title: 'Operations Management System | Syntecho',
  description: 'Custom operations management systems for order fulfillment, scheduling, and logistics automation.',
}

const lk = 'text-[color:var(--rd-accent)] underline-offset-4 hover:underline'

export default function OperationsManagementSystem() {
  return (
    <main>
      <PageHero
        title="Operations Management System: Operational Platform for Enterprise Growth"
        description="A custom operations management platform designed to streamline order fulfillment, scheduling, and operational workflow automation. Our operations management systems reduce manual work, improve resource utilization, and give your operations team real-time visibility into fulfillment, logistics, and workflow execution."
        cta={{ label: 'Get Cost Estimate', href: '/tools/software-cost-calculator' }}
        secondary={{ label: 'Contact Our Operations Experts', href: '/contact' }}
        scene="operations"
      />

      <Split tone="white" title="What is an Operations Management System?" scene="operations" flip>
        <p>An operations management system is a custom-built platform that automates order fulfillment, scheduling, logistics, and operational workflows. Unlike off-the-shelf systems that force generic processes, a <Link href="/services/custom-software-development-services" className={lk}>custom operations management system</Link> is engineered around how your business actually works — your fulfillment process, your resource constraints, your service levels, and your operational model.</p>
        <p>Operations management systems eliminate manual tracking, spreadsheet-based scheduling, and email-based handoffs that slow down fulfillment. They create unified visibility into orders, inventory, resources, and logistics, and automate the workflows that connect them.</p>
      </Split>

      <Section tone="paper" title="Key Features of Operations Management Systems">
        <FeatureGrid
          items={[
            { title: 'Order Management & Fulfillment Tracking', description: 'Centralized order intake, priority management, and fulfillment status tracking.' },
            { title: 'Scheduling & Resource Allocation', description: 'Automated scheduling, resource availability tracking, and capacity planning.' },
            { title: 'Logistics & Delivery Systems', description: 'Real-time tracking, route optimization, delivery management, and proof of delivery.' },
            { title: 'Inventory Integration', description: 'Real-time inventory visibility, stock level management, and warehouse integration.' },
            { title: 'Operational Dashboards', description: 'Real-time KPI tracking, bottleneck identification, and performance analytics.' },
          ]}
        />
      </Section>

      <Section tone="white" title="Benefits of Custom Operations Management Systems">
        <FeatureGrid
          items={[
            { title: 'Reduced Manual Processing', description: 'Automate order entry, scheduling, and fulfillment tracking.' },
            { title: 'Faster Fulfillment Cycles', description: 'Eliminate bottlenecks and improve order-to-delivery time.' },
            { title: 'Better Resource Utilization', description: 'Optimize scheduling and resource allocation for maximum efficiency.' },
            { title: 'Improved Operational Visibility', description: 'Real-time dashboards and KPI tracking for informed decision-making.' },
            { title: 'Scalability', description: 'Handle growth in order volume without proportional increase in operational overhead.' },
          ]}
        />
      </Section>

      <Split tone="dark" title="Operations Automation with AI" scene="ai-automation">
        <p>Many operations management systems benefit from <Link href="/services/ai-automation-services" className="text-[color:var(--rd-accent-soft)] underline-offset-4 hover:underline">AI automation</Link> to further improve efficiency. AI can optimize routing, predict capacity needs, classify incoming orders, and surface operational insights. A comprehensive operations platform combines custom software architecture with intelligent automation.</p>
      </Split>

      <Section tone="white" title="Industries Using Operations Management Systems">
        <FeatureGrid
          items={[
            { title: 'E-Commerce & Fulfillment', description: 'Order management, warehouse automation, and delivery logistics.' },
            { title: 'Logistics & Transportation', description: 'Route optimization, fleet management, and shipment tracking.' },
            { title: 'Manufacturing & Production', description: 'Production scheduling, inventory management, and shop floor automation.' },
            { title: 'Service & Field Operations', description: 'Job scheduling, technician dispatch, and service delivery tracking.' },
            { title: 'Healthcare & Hospitality', description: 'Appointment scheduling, resource allocation, and operational workflow management.' },
          ]}
        />
      </Section>

      <section className="rd rd-paper py-16 md:py-20">
        <div className="rd-container flex flex-col gap-3 text-[15px]" style={{ color: 'var(--rd-text-2)' }}>
          <p>
            <span className="font-mono text-[12px]" style={{ color: 'var(--rd-text-3)' }}>Related: </span>
            <Link href="/resources/custom-software-development-cost" className={lk}>Software Development Cost</Link> | <Link href="/comparisons/custom-software-vs-saas" className={lk}>Custom Software vs. SaaS</Link> | <Link href="/solutions/sales-automation-system" className={lk}>Sales Automation System</Link> | <Link href="/services/custom-software-development-services" className={lk}>Custom Software Development</Link> | <Link href="/services/api-integration-services" className={lk}>API Integration Services</Link>
          </p>
          <p className="text-[13px]" style={{ color: 'var(--rd-text-3)' }}>
            Syntecho is a <Link href="/" className={lk}>custom software development company</Link> specializing in operations management systems and business automation platforms.
          </p>
        </div>
      </section>

      <CtaBand
        title="Next Steps: Build Your Operations Management System"
        text={<>If your operations team is struggling with manual processes, visibility, or fulfillment speed, a custom operations management system can transform your execution. Start with a free assessment to understand your specific needs and opportunities. Use our <Link href="/tools/software-cost-calculator" className="text-[color:var(--rd-accent-soft)] underline-offset-4 hover:underline">software cost calculator</Link> to estimate project investment.</>}
        action={<CtaLink href="/tools/software-cost-calculator">Get Cost Estimate</CtaLink>}
        secondary={{ label: 'Contact Our Operations Experts', href: '/contact' }}
      />
    </main>
  )
}
