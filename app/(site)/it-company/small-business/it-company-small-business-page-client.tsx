'use client'

import { BarChart3, Cloud, Headphones, Link2, ShieldCheck, Users } from 'lucide-react'
import { ITCompanyHero } from '@/components/it-company/it-company-hero'
import { CityHubTrustLine } from '@/components/city/city-hub-trust-line'
import { CityHubPainPoints } from '@/components/city/city-hub-pain-points'
import { CityHubServices } from '@/components/city/city-hub-services'
import { CityHubDifferentiators } from '@/components/city/city-hub-differentiators'
import { CityHubProcess } from '@/components/city/city-hub-process'
import { CityHubTechStack } from '@/components/city/city-hub-tech-stack'
import { CityHubCaseStudies } from '@/components/city/city-hub-case-studies'
import { CityHubFaqSection } from '@/components/city/city-hub-faq'
import { itCompanySmallBusinessFaqs } from './content'

const trustStats = [
  { value: '50+', label: 'Small Businesses Supported', sub: 'Across support, security, and infrastructure' },
  {
    value: 'Predictable Monthly Pricing',
    label: 'Simple Cost Model',
    sub: 'Clear recurring coverage instead of irregular repair bills',
    valueClassName: 'text-lg md:text-xl',
  },
  {
    value: 'Coordinated IT Management',
    label: 'One Partner',
    sub: 'One provider manages support, security, and infrastructure',
    valueClassName: 'text-lg md:text-xl',
  },
]

const painPoints = [
  {
    title: 'No dedicated support team is available when an issue occurs',
    description:
      'The Wi-Fi is down, email is not working, and your team is searching for fixes instead of focusing on the business.',
  },
  {
    title: 'Unclear security coverage',
    description:
      'No one is consistently checking backups or updates, and a phishing email could cause significant downtime.',
  },
  {
    title: 'A full-time IT position may not be practical',
    description:
      'You may not need a full-time specialist, but gaps in coverage can still disrupt operations.',
  },
  {
    title: 'Your IT support depends on a single freelancer',
    description:
      'When that person is unavailable, there may be no backup support.',
  },
]

const services = [
  {
    title: 'IT Outsourcing',
    description: 'Dedicated engineers that extend your team without the overhead of hiring.',
    href: '/it-outsourcing/small-business',
    icon: Users,
  },
  {
    title: 'IT Support',
    description: 'Ongoing technical support to keep your day-to-day systems running.',
    href: '/it-support/small-business',
    icon: Headphones,
  },
  {
    title: 'IT Security',
    description: 'Practical protection for your applications, data, and accounts.',
    href: '/it-security/small-business',
    icon: ShieldCheck,
  },
  {
    title: 'Cloud Migration',
    description: 'Move to the cloud and cut infrastructure cost and maintenance.',
    href: '/cloud-migration/small-business',
    icon: Cloud,
  },
  {
    title: 'Data Analytics',
    description: 'Turn your data into clear dashboards and decision-ready reporting.',
    href: '/data-analytics/small-business',
    icon: BarChart3,
  },
  {
    title: 'Odoo Integration',
    description: 'Connect and automate your business apps on one affordable platform.',
    href: '/odoo-integration/small-business',
    icon: Link2,
  },
]

const differentiators = [
  {
    title: 'Predictable Monthly Cost',
    description:
      'Predictable monthly pricing instead of irregular repair costs or the overhead of adding a full-time position.',
  },
  {
    title: 'One Team for Everything',
    description:
      'Support, security, and infrastructure are managed together instead of being divided among separate freelancers or vendors.',
  },
  {
    title: 'Responsive, Human Support',
    description:
      'A support professional who understands your environment responds when you need assistance.',
  },
  {
    title: 'Grows With You',
    description:
      'Add users, devices, services, or custom software as your business grows.',
  },
]

const processSteps = [
  {
    number: '01',
    title: 'Free IT Assessment',
    description:
      'We review your current IT environment and identify coverage gaps. Deliverable: a clear, plain-language assessment with recommendations.',
  },
  {
    number: '02',
    title: 'Clear Plan & Monthly Quote',
    description:
      'We recommend the appropriate level of coverage and explain the monthly cost. Deliverable: a clear scope and predictable monthly quote.',
  },
  {
    number: '03',
    title: 'Onboarding',
    description:
      'We configure monitoring, security, and support with minimal disruption to your operations. Deliverable: configured monitoring, security controls, and support access.',
  },
  {
    number: '04',
    title: 'Ongoing Support',
    description:
      'We manage your day-to-day IT operations and provide support when your team needs it. Deliverable: help desk coverage, monitoring, and a monthly service review.',
  },
]

const techTabs = [
  {
    label: 'Security',
    items: ['Endpoint protection / EDR', 'Firewall management', 'Email security', 'Multi-factor authentication', 'Patch management'],
  },
  {
    label: 'Backup & Recovery',
    items: ['Cloud backups', 'Disaster recovery', 'Business continuity'],
  },
  {
    label: 'Productivity',
    items: ['Microsoft 365', 'Google Workspace', 'Email', 'File sharing'],
  },
  {
    label: 'Monitoring & Support',
    items: ['Continuous monitoring', 'Remote help desk', 'Ticketing'],
  },
  {
    label: 'Cloud & Network',
    items: ['Microsoft Azure', 'Foundational AWS services', 'Wi-Fi', 'Network management'],
  },
  {
    label: 'Custom (Optional)',
    items: ['Custom web applications', 'Custom mobile applications'],
  },
]

export function ITCompanySmallBusinessPageClient() {
  return (
    <>
      <ITCompanyHero
        breadcrumbLabel="IT Company for Small Business"
        badge="IT Services for Small Business"
        heading="IT Company for Small Business Software Development in the USA"
        description="For many small businesses, adding a full-time IT specialist is not necessary, but technical issues still occur and security still requires ongoing attention. Syntecho provides small businesses with outsourced IT support, including help desk services, security, backups, and Microsoft 365 management through predictable monthly pricing, with custom software available when needed."
        bullets={[
          'Help desk and support: one team to contact when an issue occurs',
          'Security, backups, and monitoring managed for your business',
          'Predictable monthly pricing without adding a full-time IT position',
        ]}
        ctaLabel="Get a Free IT Assessment"
        ctaMicrocopy="Free IT assessment for your business · Response within 1 business day"
        trustStats={trustStats}
      />
      <CityHubTrustLine text="IT services for small businesses that do not have or need a full-time IT team. One provider manages support, security, and infrastructure. Managed IT services for small business mean broad technology coverage without having to build and manage a full in-house IT team." />
      <CityHubPainPoints
        title="Common IT Challenges for Small Businesses"
        description="When you run a small business, IT may not be your primary responsibility, but a disruption can quickly affect the entire company. These are some of the challenges small businesses face most often."
        items={painPoints}
        footer="Outsourced IT addresses each of these challenges by providing coordinated support through one team and predictable monthly pricing."
      />
      <CityHubServices
        title="Managed IT Services for Small Business"
        description="Core IT services for a small business, managed by one team."
        services={services}
      />
      <CityHubDifferentiators
        title="Why Outsourced IT Makes Sense for a Small Business"
        items={differentiators}
      />
      <CityHubProcess title="How It Works" steps={processSteps} />
      <CityHubTechStack title="Tools We Use for Small Business IT" tabs={techTabs} />
      <CityHubCaseStudies
        title="Review Delivery Work Across Support, Security, and Custom Software"
        description="Review our work to see how we approach managed support, business systems, and practical software delivery for growing companies."
        href="/work"
        ctaLabel="View Case Studies"
      />
      <CityHubFaqSection
        title="Questions About IT Services for Small Business"
        faqs={itCompanySmallBusinessFaqs}
      />
    </>
  )
}
