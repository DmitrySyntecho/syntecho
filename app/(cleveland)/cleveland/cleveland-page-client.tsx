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
import { clevelandFaqs } from './content';

const trustStats = [
  { value: '50+', label: 'Products Shipped', sub: 'Across web, mobile, and platform systems' },
  {
    value: 'Senior-led',
    label: 'Engineering Leadership',
    sub: 'Architecture through launch with delivery ownership',
  },
  {
    value: 'Manufacturing · Healthcare · B2B',
    label: 'Cleveland Industry Context',
    sub: 'Relevant Northeast Ohio product and operations experience',
    valueClassName: 'text-lg md:text-xl',
  },
  {
    value: 'Long-Term Continuity',
    label: 'Senior Engineers Stay Involved',
    sub: 'Product knowledge is preserved after launch',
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
    title: 'Limited continuity after launch',
    description:
      'The product launched, but the original delivery team was no longer available, making future changes slower and more difficult.',
  },
  {
    title: 'Limited industry context',
    description: 'The team lacked relevant manufacturing or healthcare experience, which led to avoidable rework.',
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
    href: '/web-development/cleveland',
    icon: MonitorSmartphone,
  },
  {
    title: 'Mobile App Development',
    description: 'Native and cross-platform products for iOS and Android.',
    href: '/mobile-app-development/cleveland',
    icon: Workflow,
  },
  {
    title: 'SaaS & Product Engineering',
    description: 'From MVP through multi-tenant product scaling.',
    href: '/saas-development/cleveland',
    icon: Sparkles,
  },
  {
    title: 'Enterprise Software Development',
    description: 'Large-scale systems, integrations, and legacy modernization.',
    href: '/enterprise-software-development/cleveland',
    icon: Layers,
  },
  {
    title: 'AI Software Development',
    description: 'Custom AI features, automation, and intelligent products.',
    href: '/ai-software-development/cleveland',
    icon: Brain,
  },
  {
    title: 'IT Consulting',
    description: 'Technology strategy, architecture, and delivery advisory.',
    href: '/it-consulting/cleveland',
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
    title: 'The Same Senior Engineers Stay Involved',
    description:
      'The senior engineers who build your product remain involved after launch, helping preserve product knowledge and reduce the time required for future changes.',
  },
  {
    title: 'NE Ohio Industry Context',
    description:
      'Engineers with manufacturing and healthcare experience can reduce avoidable rework and improve product decisions.',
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
      'We define the product, target users, and requirements. Deliverable: documented scope, delivery assumptions, and estimate.',
  },
  {
    number: '02',
    title: 'Architecture & Design',
    description:
      'We design the system architecture and user experience for future scale. Deliverable: architecture, designs, and a fixed-price scope.',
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
    title: 'Iterate & Support',
    description:
      'The same senior engineers continue product development as your needs evolve. Deliverable: ongoing delivery against an agreed roadmap.',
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
    label: 'Integrations',
    items: ['ERP integration', 'REST and GraphQL APIs', 'Manufacturing integrations', 'Healthcare system integrations'],
  },
  {
    label: 'Cloud / DevOps',
    items: ['AWS', 'Azure', 'GCP', 'Kubernetes', 'Docker', 'CI/CD'],
  },
  {
    label: 'Data / QA',
    items: ['Snowflake', 'dbt', 'Automated testing', 'Microservices'],
  },
];

export function ClevelandPageClient() {
  return (
    <>
      <CityHubHero
        city="Cleveland"
        badge="Software Development Company · Cleveland"
        heading="Software Development Company in Cleveland Built for Business Growth"
        description="NE Ohio manufacturers, healthcare organizations, and B2B companies need software built for long-term use and supported by a team that understands the product over time. Syntecho provides custom software development for Cleveland teams, with senior engineers leading web, mobile, and platform delivery and remaining involved after launch to support and improve the product."
        bullets={[
          'Custom web, mobile, and platform software development',
          'Senior engineering experience across NE Ohio industries, including manufacturing, healthcare, and B2B',
          'Long-term engineering continuity: the same senior engineers remain involved through delivery and after launch',
        ]}
        ctaLabel="Get a Free Consultation"
        ctaMicrocopy="Free project consultation · Response within 1 business day"
        trustStats={trustStats}
      />
      <CityHubTrustLine text="For companies seeking a custom software development company in Cleveland, Syntecho builds web, mobile, and platform products with consistent senior engineering involvement throughout delivery and after launch. Software development services in Cleveland are easy to find. The challenge is finding a partner with senior engineering leadership, delivery ownership, and long-term product continuity." />
      <CityHubPainPoints
        title="Why Software Projects Stall in Cleveland"
        description="Many vendors are willing to take on a project. Fewer provide consistent ownership through delivery, launch, and continued product development. These are some of the issues NE Ohio companies ask us to address."
        items={painPoints}
        footer="Each issue comes back to the experience, continuity, and ownership of the delivery team. That is what a reliable software development company in Cleveland should get right."
      />
      <CityHubServices
        title="Our Software Development Services in Cleveland"
        description="Product engineering across web, mobile, and platforms."
        services={services}
      />
      <CityHubDifferentiators
        title="What Sets Syntecho Apart as a Cleveland Software Development Partner"
        items={differentiators}
      />
      <CityHubProcess title="How We Build" steps={processSteps} />
      <CityHubTechStack
        title="Technologies We Use to Build, Integrate, and Support Products Long-Term"
        tabs={techTabs}
      />
      <CityHubCaseStudies
        title="Review Software Delivery Work Across Products and Platforms"
        description="Review our work to see how we approach product engineering, long-term delivery continuity, and software that supports operational teams over time."
        href="/work"
        ctaLabel="View Case Studies"
      />
      <CityHubFaqSection
        title="Questions About Working With a Cleveland Software Development Company"
        faqs={clevelandFaqs}
      />
    </>
  );
}
