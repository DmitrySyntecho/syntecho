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
import { newYorkFaqs } from './content';

const trustStats = [
  { value: '50+', label: 'Products Shipped', sub: 'Across web, mobile, and SaaS' },
  { value: 'Senior-led', label: 'Delivery Ownership', sub: 'Architecture through launch' },
  {
    value: 'FinTech · Media · SaaS',
    label: 'NYC Industry Context',
    sub: 'Relevant product experience',
    valueClassName: 'text-lg md:text-xl',
  },
  { value: 'MVP → Scale', label: 'Full Lifecycle', sub: 'From first release to growth' },
];

const painPoints = [
  {
    title: 'Unexpected changes in team seniority',
    description:
      'Senior engineers lead the early conversations, then delivery gets handed to a less experienced team once the project starts.',
  },
  {
    title: 'An MVP that was not designed for future growth',
    description:
      'The first release looks fine in demos, but the architecture struggles as real users, integrations, and data volume increase.',
  },
  {
    title: 'A vendor focused on staffing rather than delivery',
    description:
      'Resources are assigned, but nobody owns product outcomes, technical decisions, or the path to launch.',
  },
  {
    title: 'Limited industry context',
    description:
      'Without fintech, media, or SaaS context, teams miss constraints early and create rework later in the project.',
  },
];

const services = [
  {
    title: 'Web Development',
    description: 'Custom web applications and platforms built around your business goals.',
    href: '/web-development/new-york',
    icon: MonitorSmartphone,
  },
  {
    title: 'Mobile App Development',
    description: 'Native and cross-platform products for iOS and Android.',
    href: '/mobile-app-development/new-york',
    icon: Workflow,
  },
  {
    title: 'SaaS & Product Engineering',
    description: 'From MVP through multi-tenant product scaling.',
    href: '/saas-development/new-york',
    icon: Sparkles,
  },
  {
    title: 'Enterprise Software Development',
    description: 'Large-scale systems, integrations, and legacy modernization.',
    href: '/enterprise-software-development/new-york',
    icon: Layers,
  },
  {
    title: 'AI Software Development',
    description: 'Custom AI features, automation, and intelligent products.',
    href: '/ai-software-development/new-york',
    icon: Brain,
  },
  {
    title: 'IT Consulting',
    description: 'Technology strategy, architecture, and delivery advisory.',
    href: '/it-consulting/new-york',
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
    title: 'Built to Scale',
    description:
      'Architecture is designed for production use and future growth from the start, reducing the risk of early rebuilds as demand increases.',
  },
  {
    title: 'NYC Industry Context',
    description:
      'Experience across fintech, media, and SaaS helps reduce avoidable rework and improves product decisions earlier in the process.',
  },
  {
    title: 'Delivery Ownership, Not Just Team Capacity',
    description:
      'We take responsibility for product delivery rather than supplying engineering capacity without clear accountability.',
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
      'We design the system architecture and user experience for future scale. Deliverable: architecture, designs, and fixed-price scope.',
  },
  {
    number: '03',
    title: 'Agile Build',
    description:
      'Senior engineers work in two-week sprints, and you review working software at the end of each sprint. Deliverable: reviewable increments.',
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
    label: 'Cloud / DevOps',
    items: ['AWS', 'Azure', 'GCP', 'Kubernetes', 'Docker', 'CI/CD'],
  },
  {
    label: 'Data / AI',
    items: ['Snowflake', 'dbt', 'OpenAI / LLM', 'TensorFlow', 'pgvector'],
  },
  {
    label: 'QA / Architecture',
    items: ['Automated testing', 'Microservices', 'Event-driven architecture', 'API design'],
  },
];

export function NewYorkPageClient() {
  return (
    <>
      <CityHubHero
        city="New York"
        badge="Software Development Company · NYC"
        heading="Software Development Company in New York Built for Business Growth"
        description="From fintech platforms to media applications and SaaS products, New York teams need software designed for reliable delivery and long-term growth. Syntecho provides custom software development for New York companies with senior engineering leadership across web, mobile, and platform products."
        bullets={[
          'Custom web, mobile, and SaaS product development',
          'Senior engineering experience across fintech, media, and SaaS',
          'From MVP development through product scaling with delivery ownership',
        ]}
        ctaLabel="Get a Free Consultation"
        ctaMicrocopy="Free project consultation · Response within 1 business day"
        trustStats={trustStats}
      />
      <CityHubTrustLine text="A software development company in New York should bring senior engineering leadership, delivery ownership, and relevant industry experience. Software development companies in NYC are easy to find. The harder part is finding a team that stays accountable from discovery through launch." />
      <CityHubPainPoints
        title="Why Software Projects Stall in New York"
        description="Many vendors are willing to take on a project. Fewer provide consistent ownership through delivery and launch. These are some of the issues we are often asked to address."
        items={painPoints}
        footer="Each issue comes back to the experience, continuity, and ownership of the delivery team. That is what a reliable software development company in New York should get right."
      />
      <CityHubServices
        title="Our Software Development Services in New York"
        description="Product engineering across web, mobile, and platforms."
        services={services}
      />
      <CityHubDifferentiators
        title="What Sets Syntecho Apart as a Software Development Company in New York"
        items={differentiators}
      />
      <CityHubProcess title="How We Build" steps={processSteps} />
      <CityHubTechStack title="Technologies We Use to Build and Scale Products" tabs={techTabs} />
      <CityHubCaseStudies
        title="See How We Deliver Across Industries"
        description="Review our software delivery work to see how we approach product engineering, business systems, and platform modernization."
        href="/work"
        ctaLabel="View Case Studies"
      />
      <CityHubFaqSection title="Questions About Working With a New York Software Development Company" faqs={newYorkFaqs} />
    </>
  );
}
