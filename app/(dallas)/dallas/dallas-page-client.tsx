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
import { dallasFaqs } from './content';

const trustStats = [
  { value: '50+', label: 'Products Shipped', sub: 'Across web, mobile, and platform systems' },
  {
    value: 'Senior-led',
    label: 'Engineering Leadership',
    sub: 'Architecture through launch with delivery ownership',
  },
  {
    value: 'Startup to Fortune 500',
    label: 'DFW Business Range',
    sub: 'From scaling products to enterprise platforms',
    valueClassName: 'text-lg md:text-xl',
  },
  {
    value: 'Own Delivery Through Scale',
    label: 'Clear Accountability',
    sub: 'Delivery ownership from scope through continued development',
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
    title: 'Staffing without clear delivery ownership',
    description:
      'The vendor supplied resources without clear product ownership, so priorities drifted and deadlines slipped.',
  },
  {
    title: 'Architecture that was not designed for growth',
    description: 'The initial product performed well, but the architecture struggled as usage and business requirements increased.',
  },
  {
    title: 'Limited continuity after launch',
    description:
      'The product launched, but the delivery team was no longer available when continued development became necessary.',
  },
];

const services = [
  {
    title: 'Web Development',
    description: 'Custom web applications and platforms built around your business goals.',
    href: '/web-development/dallas',
    icon: MonitorSmartphone,
  },
  {
    title: 'Mobile App Development',
    description: 'Native and cross-platform products for iOS and Android.',
    href: '/mobile-app-development/dallas',
    icon: Workflow,
  },
  {
    title: 'SaaS & Product Engineering',
    description: 'From MVP through multi-tenant product scaling.',
    href: '/saas-development/dallas',
    icon: Sparkles,
  },
  {
    title: 'Enterprise Software Development',
    description: 'Large-scale systems, integrations, and legacy modernization.',
    href: '/enterprise-software-development/dallas',
    icon: Layers,
  },
  {
    title: 'AI Software Development',
    description: 'Custom AI features, automation, and intelligent products.',
    href: '/ai-software-development/dallas',
    icon: Brain,
  },
  {
    title: 'IT Consulting',
    description: 'Technology strategy, architecture, and delivery advisory.',
    href: '/it-consulting/dallas',
    icon: Search,
  },
];

const differentiators = [
  {
    title: 'We Own Delivery',
    description:
      'Senior engineers remain accountable for delivery from discovery through launch and continued product development.',
  },
  {
    title: 'Continued Development After Launch',
    description:
      'The same accountable engineering team remains involved after launch and continues building as the product and business scale.',
  },
  {
    title: 'Built to Scale',
    description:
      'Architecture designed for growth from the MVP stage through enterprise-scale usage.',
  },
  {
    title: 'Senior Engineers From Discovery Through Delivery',
    description:
      'The senior engineers involved in discovery remain directly involved in architecture, implementation, and delivery.',
  },
];

const processSteps = [
  {
    number: '01',
    title: 'Discovery & Scope',
    description:
      'We define the product, target users, and requirements. Deliverable: documented scope, delivery assumptions, and estimate.',
  },
  {
    number: '02',
    title: 'Architecture & Design',
    description:
      'We design the system architecture for future scale. Deliverable: architecture, designs, and a fixed-price scope.',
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
      'We manage testing, release preparation, and production deployment. Deliverable: a validated production release.',
  },
  {
    number: '05',
    title: 'Iterate & Scale',
    description:
      'The same accountable engineering team continues product development as your needs evolve. Deliverable: ongoing delivery against an agreed roadmap.',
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
    label: 'Cloud / DevOps',
    items: ['AWS', 'Azure', 'GCP', 'Kubernetes', 'Docker', 'CI/CD'],
  },
  {
    label: 'Data / AI',
    items: ['Snowflake', 'dbt', 'OpenAI APIs and LLM integrations', 'TensorFlow', 'pgvector'],
  },
  {
    label: 'Enterprise / Scale',
    items: ['Microservices', 'Event-driven architecture', 'API design', 'Multi-tenant SaaS', 'High availability'],
  },
];

export function DallasPageClient() {
  return (
    <>
      <CityHubHero
        city="Dallas"
        badge="Software Development Company · Dallas"
        heading="Software Development Company in Dallas Built for Business Growth"
        description="From scaling startups to established enterprises, DFW companies need software designed for reliable delivery and long-term growth. Syntecho provides custom software development for Dallas teams, with senior engineers accountable for delivering web, mobile, and platform products from MVP through enterprise scale."
        bullets={[
          'Custom web, mobile, and enterprise software development',
          'Senior engineering experience across DFW industries, including financial services, telecommunications, and enterprise technology',
          'Delivery ownership from initial scope through launch and continued product development',
        ]}
        ctaLabel="Get a Free Consultation"
        ctaMicrocopy="Free project consultation · Response within 1 business day"
        trustStats={trustStats}
      />
      <CityHubTrustLine text="For companies seeking a custom software development company in Dallas, Syntecho builds web, mobile, and enterprise products with consistent senior engineering involvement and clear delivery ownership. Software development companies in Dallas are easy to find. The challenge is finding a partner with senior engineering leadership, clear accountability, and continued involvement after launch." />
      <CityHubPainPoints
        title="Why Software Projects Stall in Dallas"
        description="DFW companies often move quickly, while software delivery can lose momentum without clear ownership. Many vendors will take on a project, but fewer remain accountable through delivery, launch, and continued development. These are some of the issues we are often asked to address."
        items={painPoints}
        footer="Each issue comes back to delivery ownership, engineering continuity, and clear accountability. That is what a reliable software development company in Dallas should get right."
      />
      <CityHubServices
        title="Our Software Development Services in Dallas"
        description="Product engineering across web, mobile, and enterprise platforms."
        services={services}
      />
      <CityHubDifferentiators
        title="What Sets Syntecho Apart as a Dallas Software Development Partner"
        items={differentiators}
      />
      <CityHubProcess title="How We Build" steps={processSteps} />
      <CityHubTechStack
        title="Technologies We Use to Build and Scale Products Reliably"
        tabs={techTabs}
      />
      <CityHubCaseStudies
        title="Review Software Delivery Work Across Products and Platforms"
        description="Review our work to see how we approach product engineering, delivery accountability, and software built to scale from MVP to enterprise usage."
        href="/work"
        ctaLabel="View Case Studies"
      />
      <CityHubFaqSection
        title="Questions About Working With a Dallas Software Development Company"
        faqs={dallasFaqs}
      />
    </>
  );
}
