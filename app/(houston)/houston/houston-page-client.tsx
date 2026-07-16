'use client';

import { Brain, Layers, MonitorSmartphone, Search, Sparkles, Workflow } from 'lucide-react';
import { CityHubHero } from '@/components/city/city-hub-hero';
import { CityHubTrustLine } from '@/components/city/city-hub-trust-line';
import { CityHubPainPoints } from '@/components/city/city-hub-pain-points';
import { CityHubServices } from '@/components/city/city-hub-services';
import { CityHubDifferentiators } from '@/components/city/city-hub-differentiators';
import { CityHubProcess } from '@/components/city/city-hub-process';
import { CityHubTechStack } from '@/components/city/city-hub-tech-stack';
import { CityHubCaseStudies } from '@/components/city/city-hub-case-studies';
import { CityHubFaqSection } from '@/components/city/city-hub-faq';
import { houstonFaqs } from './content';

const trustStats = [
  { value: '50+', label: 'Products Shipped', sub: 'Across web, mobile, and platform systems' },
  {
    value: 'Senior-led',
    label: 'Engineering Leadership',
    sub: 'Architecture through launch with delivery ownership',
  },
  {
    value: 'Energy · Healthcare · Logistics',
    label: 'Houston Industry Context',
    sub: 'Relevant operational and domain experience',
    valueClassName: 'text-lg md:text-xl',
  },
  {
    value: 'Built to Run Reliably',
    label: 'Mission-Critical Delivery',
    sub: 'Engineered for dependable production performance',
    valueClassName: 'text-lg md:text-xl',
  },
];

const painPoints = [
  {
    title: 'Unexpected changes in team seniority',
    description:
      'Senior engineers led the initial discussions, but delivery was later assigned to a less experienced team.',
  },
  {
    title: 'Software that does not perform reliably in real operations',
    description:
      'The software performed well in a demonstration but struggled under real energy or healthcare workloads.',
  },
  {
    title: 'Limited domain context',
    description: 'The team lacked relevant energy or healthcare experience, which led to avoidable rework.',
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
    href: '/web-development/houston',
    icon: MonitorSmartphone,
  },
  {
    title: 'Mobile App Development',
    description: 'Native and cross-platform products for iOS and Android.',
    href: '/mobile-app-development/houston',
    icon: Workflow,
  },
  {
    title: 'SaaS & Product Engineering',
    description: 'From MVP through multi-tenant product scaling.',
    href: '/saas-development/houston',
    icon: Sparkles,
  },
  {
    title: 'Enterprise Software Development',
    description: 'Large-scale systems, integrations, and legacy modernization.',
    href: '/enterprise-software-development/houston',
    icon: Layers,
  },
  {
    title: 'AI Software Development',
    description: 'Custom AI features, automation, and intelligent products.',
    href: '/ai-software-development/houston',
    icon: Brain,
  },
  {
    title: 'IT Consulting',
    description: 'Technology strategy, architecture, and delivery advisory.',
    href: '/it-consulting/houston',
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
    title: 'Built to Run Reliably',
    description:
      'Software engineered for demanding energy and healthcare environments, with reliability considered from architecture through production.',
  },
  {
    title: 'Houston Domain Context',
    description:
      'Engineers with energy and healthcare experience can reduce avoidable rework and improve product decisions.',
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
      'We define the product, target users, and operational requirements. Deliverable: documented scope, delivery assumptions, and estimate.',
  },
  {
    number: '02',
    title: 'Architecture & Design',
    description:
      'We design the system architecture for reliability and future scale. Deliverable: architecture, designs, and a fixed-price scope.',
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
    label: 'Mobile / Field',
    items: ['React Native', 'Swift (iOS)', 'Kotlin (Android)', 'Offline-capable apps'],
  },
  {
    label: 'Data / IoT',
    items: ['Kafka', 'Time-series databases', 'Sensor and IoT pipelines', 'Snowflake', 'dbt'],
  },
  {
    label: 'Cloud / DevOps',
    items: ['AWS', 'Azure', 'GCP', 'Kubernetes', 'Docker', 'CI/CD'],
  },
  {
    label: 'Reliability / QA',
    items: ['Automated testing', 'Monitoring', 'High-availability architecture'],
  },
];

export function HoustonPageClient() {
  return (
    <>
      <CityHubHero
        city="Houston"
        badge="Software Development Company · Houston"
        heading="Software Development Company in Houston Built for Business Growth"
        description="From energy operations platforms to health-tech and logistics software, Houston companies need software designed for reliable performance in demanding environments. Syntecho provides custom software development for Houston teams, with senior engineers leading the delivery of web, mobile, and platform products built for launch and dependable production performance."
        bullets={[
          'Custom web, mobile, and platform software development',
          'Senior engineering experience across Houston industries, including energy, healthcare, and logistics',
          'Built for mission-critical operations: we take responsibility for delivery rather than simply providing team capacity',
        ]}
        ctaLabel="Get a Free Consultation"
        ctaMicrocopy="Free project consultation · Response within 1 business day"
        trustStats={trustStats}
      />
      <CityHubTrustLine text="For companies seeking a custom software development company in Houston, Syntecho builds web, mobile, and platform products with consistent senior engineering involvement throughout delivery. Software development companies in Houston are easy to find. The challenge is finding a partner with senior engineering leadership, delivery ownership, and relevant energy or healthcare experience." />
      <CityHubPainPoints
        title="Why Software Projects Stall in Houston"
        description="Many vendors are willing to take on a project. Fewer provide consistent ownership through delivery and launch, especially when software must perform reliably in field or clinical environments. These are some of the issues we are often asked to address."
        items={painPoints}
        footer="Each issue comes back to the experience, continuity, and domain understanding of the delivery team. That is what a reliable software development company in Houston should get right."
      />
      <CityHubServices
        title="Our Software Development Services in Houston"
        description="Product engineering across web, mobile, and platforms."
        services={services}
      />
      <CityHubDifferentiators
        title="What Sets Syntecho Apart as a Houston Software Development Partner"
        items={differentiators}
      />
      <CityHubProcess title="How We Build" steps={processSteps} />
      <CityHubTechStack title="Technologies We Use to Build and Run Products Reliably" tabs={techTabs} />
      <CityHubCaseStudies
        title="Review Software Delivery Work Across Products and Platforms"
        description="Review our work to see how we approach product engineering, mission-critical systems, and operational software in demanding environments."
        href="/work"
        ctaLabel="View Case Studies"
      />
      <CityHubFaqSection
        title="Questions About Working With a Houston Software Development Company"
        faqs={houstonFaqs}
      />
    </>
  );
}
