import type { Metadata } from 'next'
import { CheckCircle2, Users, Calendar, DollarSign, BarChart3, Zap } from 'lucide-react'
import { HeroWithAnimation } from '@/components/hero-with-animation'
import { RelatedServices, type RelatedItem } from '@/components/related-services'
import { AreasWeServe } from '@/components/areas-we-serve'
import { Section, FeatureGrid, Split, CheckList, CtaBand, CtaLink } from '@/components/redesign/kit/blocks'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/hr-management-software',
  },
  title: 'HR Management Software Development | Syntecho',
  description: 'Syntecho builds custom HRMS solutions to automate HR workflows, payroll, and employee lifecycle management for businesses.',
  keywords: 'HR management software, HRIS, payroll system, employee management, human resources platform',
  openGraph: {
    images: ogImage('HR Management Software Development | Syntecho', '/hr-management-software'),
    title: 'HR Management Software Development | Syntecho',
    description: 'Syntecho builds custom HRMS solutions to automate HR workflows, payroll, and employee lifecycle management for businesses.',
    type: 'website',
  },
}

const servicesOffered = [
  {
    icon: Users,
    title: 'Employee Management',
    description: 'We build centralized employee record systems that manage the full lifecycle—from onboarding and role changes to offboarding—reducing manual HR administration.',
  },
  {
    icon: Calendar,
    title: 'Time & Attendance',
    description: 'Our time-tracking modules automate clock-in/out, PTO accrual, and schedule management, giving managers real-time visibility into workforce availability.',
  },
  {
    icon: DollarSign,
    title: 'Payroll Processing',
    description: 'We develop automated payroll engines that calculate wages, deductions, and taxes accurately every pay cycle, with direct-deposit integration and audit-ready reports.',
  },
  {
    icon: Zap,
    title: 'Benefits Administration',
    description: 'We create self-service benefits portals where employees can enroll in health plans, manage 401(k) contributions, and update dependents without HR intervention.',
  },
  {
    icon: BarChart3,
    title: 'HR Analytics',
    description: 'Our analytics dashboards surface workforce metrics—headcount, turnover, compensation trends, and performance data—to help leaders make informed people decisions.',
  },
  {
    icon: CheckCircle2,
    title: 'Compliance',
    description: 'We embed labor-law compliance into your HR platform, automating required filings, audit trails, and policy enforcement to reduce legal and regulatory risk.',
  },
]

const relatedServices: RelatedItem[] = [
  {
    title: 'Custom Software Development',
    description: 'Tailor-made software solutions—from business process automation to customer-facing platforms—built to fit your exact workflows and requirements.',
    href: '/custom-software-development/',
  },
  {
    title: 'Data Analytics',
    description: 'Business intelligence and analytics platforms that turn raw data into actionable insights for faster, more confident decision-making.',
    href: '/data-analytics/',
  },
  {
    title: 'Cloud Migration',
    description: 'Move your HR platform and other on-premises systems to the cloud securely, with minimal downtime and full data integrity throughout the transition.',
    href: '/cloud-migration/',
  },
]

export default function HRSoftwarePage() {
  return (
    <main>
      <HeroWithAnimation
        title="Human Resource Management System Software for Automated Workforce Operations"
        description="Syntecho builds HRIS platforms for human resources. From payroll to benefits, we deliver HR software that streamlines operations and improves compliance."
        bullets={['Employee records, onboarding, and offboarding automation', 'Time tracking, PTO management, and payroll integrations', 'Performance reviews, goals, and 360-degree feedback tools', 'Self-service portals that reduce HR admin workload']}
        primaryCTA={{ text: 'Get a Quote', href: '/contact' }}
        secondaryCTA={{ text: 'Learn More', href: '#services' }}
        animationType="system"
      />

      <Section id="services" tone="white" kicker="Services" title="HR Software Development">
        <FeatureGrid items={servicesOffered.map((service) => ({ title: service.title, description: service.description }))} />
      </Section>

      <Split tone="paper" title="Why Choose Our HR Software Services" scene="hr">
        <CheckList
          cols={1}
          items={[
            'Comprehensive employee information system',
            'Automated payroll and tax calculations',
            'Self-service employee portals',
            'Performance management tools',
            'Compliance with labor regulations',
            'Integration with accounting systems',
          ]}
        />
      </Split>

      <CtaBand
        title="Ready to Build Your HR Platform?"
        text="Let's develop an HR management system that optimizes employee operations and compliance."
        action={<CtaLink href="/contact">Start Your Platform</CtaLink>}
      />

      <RelatedServices items={relatedServices} />
      <AreasWeServe />
    </main>
  )
}
