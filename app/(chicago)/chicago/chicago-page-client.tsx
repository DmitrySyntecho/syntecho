'use client';

import {
  Brain,
  Layers,
  MonitorSmartphone,
  Search,
  Sparkles,
  Workflow,
} from 'lucide-react';
import { CityHubHero } from '@/components/city/city-hub-hero';
import { CityHubTrustLine } from '@/components/city/city-hub-trust-line';
import { CityHubPainPoints } from '@/components/city/city-hub-pain-points';
import { CityHubServices } from '@/components/city/city-hub-services';
import { CityHubDifferentiators } from '@/components/city/city-hub-differentiators';
import { CityHubProcess } from '@/components/city/city-hub-process';
import { CityHubTechStack } from '@/components/city/city-hub-tech-stack';
import { CityHubCaseStudies } from '@/components/city/city-hub-case-studies';
import { CityHubFaqSection } from '@/components/city/city-hub-faq';
import { chicagoFaqs } from './content';

const trustStats = [
  { value: '50+', label: 'Products Shipped', sub: 'Across web, mobile, and enterprise systems' },
  {
    value: 'Senior-led',
    label: 'Engineering Leadership',
    sub: 'Architecture through launch with delivery ownership',
  },
  {
    value: 'Manufacturing · Logistics · Insurance',
    label: 'Chicago Industry Context',
    sub: 'Operational and enterprise workflow experience',
    valueClassName: 'text-lg md:text-xl',
  },
  {
    value: 'MVP to Enterprise',
    label: 'Full Product Lifecycle',
    sub: 'From first release through modernization and scale',
  },
];

const painPoints = [
  {
    title: 'Unexpected changes in team seniority',
    description:
      'Senior engineers led the initial discussions, but delivery was later assigned to a less experienced team.',
  },
  {
    title: 'Software that does not align with operational workflows',
    description:
      'The team lacked relevant manufacturing, logistics, or insurance context, which led to avoidable rework.',
  },
  {
    title: 'Limited compatibility with existing systems',
    description:
      'The new software could not connect to the ERP or other existing systems, leaving it isolated from the broader technology environment.',
  },
  {
    title: 'A vendor focused on staffing rather than delivery',
    description:
      'The vendor supplied resources without clear product ownership, so priorities drifted and deadlines slipped.',
  },
];

const services = [
  {
    title: 'Web Development',
    description: 'Custom web applications and platforms built around your business goals.',
    href: '/web-development/chicago',
    icon: MonitorSmartphone,
  },
  {
    title: 'Mobile App Development',
    description: 'Native and cross-platform products for iOS and Android.',
    href: '/mobile-app-development/chicago',
    icon: Workflow,
  },
  {
    title: 'SaaS & Product Engineering',
    description: 'From MVP through multi-tenant product scaling.',
    href: '/saas-development/chicago',
    icon: Sparkles,
  },
  {
    title: 'Enterprise Software Development',
    description: 'Large-scale systems, integrations, and legacy modernization.',
    href: '/enterprise-software-development/chicago',
    icon: Layers,
  },
  {
    title: 'AI Software Development',
    description: 'Custom AI features, automation, and intelligent products.',
    href: '/ai-software-development/chicago',
    icon: Brain,
  },
  {
    title: 'IT Consulting',
    description: 'Technology strategy, architecture, and delivery advisory.',
    href: '/it-consulting/chicago',
    icon: Search,
  },
];

const differentiators = [
  {
    title: 'Senior Engineering Leadership Throughout Delivery',
    description:
      'Senior engineers involved in discovery remain closely engaged throughout delivery, with clear ownership of architecture and implementation.',
  },
  {
    title: 'Built to Integrate',
    description:
      'Software is designed to connect with ERP platforms, legacy applications, and other existing systems as part of the broader technology environment.',
  },
  {
    title: 'Chicago Industry Context',
    description:
      'Engineers with manufacturing, logistics, and insurance experience can reduce avoidable rework and improve product decisions.',
  },
  {
    title: 'Delivery Ownership, Not Just Team Capacity',
    description:
      'We take responsibility for product delivery rather than providing engineering capacity without clear ownership.',
  },
];

const processSteps = [
  {
    number: '01',
    title: 'Discovery & Scope',
    description:
      'We define the product, target users, and how it fits your operations. Deliverable: documented scope, delivery assumptions, and estimate.',
  },
  {
    number: '02',
    title: 'Architecture & Design',
    description:
      'We design the system architecture and integrations for future scale. Deliverable: architecture, designs, and a fixed-price scope.',
  },
  {
    number: '03',
    title: 'Agile Build',
    description:
      'Senior engineers work in two-week sprints, and you review working software at the end of each sprint. Deliverable: working, reviewable increments.',
  },
  {
    number: '04',
    title: 'QA & Launch',
    description:
      'Testing, release preparation, and production deployment. Deliverable: a validated production release.',
  },
  {
    number: '05',
    title: 'Iterate & Scale',
    description:
      'We continue product development as your needs evolve. Deliverable: ongoing delivery against an agreed roadmap.',
  },
];

const techTabs = [
  {
    label: 'Backend',
    items: ['Node.js', 'Python', 'Java', '.NET', 'Go', 'PostgreSQL', 'GraphQL'],
  },
  {
    label: 'Frontend',
    items: ['React', 'Next.js', 'Angular', 'Vue', 'TypeScript'],
  },
  {
    label: 'Mobile',
    items: ['React Native', 'Swift (iOS)', 'Kotlin (Android)', 'Flutter'],
  },
  {
    label: 'Integrations / Enterprise',
    items: ['SAP', 'Microsoft Dynamics', 'REST APIs', 'GraphQL APIs', 'EDI', 'Message queues'],
  },
  {
    label: 'Cloud / DevOps',
    items: ['AWS', 'Azure', 'GCP', 'Kubernetes', 'Docker', 'CI/CD'],
  },
  {
    label: 'Data / QA',
    items: ['Snowflake', 'dbt', 'Automated testing', 'Microservices', 'Event-driven architecture'],
  },
];

export function ChicagoPageClient() {
  return (
    <>
      <CityHubHero
        city="Chicago"
        badge="Software Development Company · Chicago"
        heading="Software Development Company in Chicago Built for Business Growth"
        description="From supply-chain platforms to enterprise tools and customer applications, Chicago companies need software designed for reliable delivery and long-term growth. Syntecho provides custom software development for Chicago teams, with senior engineers leading the delivery of web, mobile, and platform products built for launch and future growth."
        bullets={[
          'Custom web, mobile, and enterprise software development',
          'Senior engineering experience across Chicago industries, including manufacturing, logistics, and insurance',
          'From MVP development through enterprise scale: we take responsibility for delivery rather than only providing team capacity',
        ]}
        ctaLabel="Get a Free Consultation"
        ctaMicrocopy="Free project consultation · Response within 1 business day"
        trustStats={trustStats}
      />
      <CityHubTrustLine text="For companies looking for a software developer in Chicago, Syntecho builds custom web, mobile, and enterprise products with consistent senior engineering involvement throughout delivery. Software development firms in Chicago are easy to find. The challenge is finding a partner with senior engineering leadership, delivery ownership, and relevant industry experience." />
      <CityHubPainPoints
        title="Why Software Projects Stall in Chicago"
        description="Many vendors are willing to take on a project. Fewer provide consistent ownership through delivery and launch, especially when the work involves operational workflows or legacy systems. These are some of the issues we are often asked to address."
        items={painPoints}
        footer="Each issue comes back to the experience, continuity, and industry understanding of the delivery team. That is what a reliable software development company in Chicago should get right."
      />
      <CityHubServices
        title="Our Software Development Services in Chicago"
        description="Product engineering across web, mobile, and enterprise platforms."
        services={services}
      />
      <CityHubDifferentiators
        title="What Sets Syntecho Apart as a Chicago Software Development Partner"
        items={differentiators}
      />
      <CityHubProcess title="How We Build" steps={processSteps} />
      <CityHubTechStack title="Technologies We Use to Build and Integrate Products" tabs={techTabs} />
      <CityHubCaseStudies
        title="Review Software Delivery Work Across Products and Platforms"
        description="Review our work to see how we approach product engineering, enterprise systems, and platform modernization for complex delivery environments."
        href="/work"
        ctaLabel="View Case Studies"
      />
      <CityHubFaqSection title="Questions About Working With a Chicago Software Development Company" faqs={chicagoFaqs} />
    </>
  );
}
