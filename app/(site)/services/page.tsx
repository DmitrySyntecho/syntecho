import type { ReactNode } from 'react';
import type { Metadata } from 'next';
import { ArrowRight } from 'lucide-react';
import { PageHero } from '@/components/redesign/kit/page-hero';
import { Section, FeatureGrid, CtaBand, CtaLink } from '@/components/redesign/kit/blocks';

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: 'https://syntecho.com/services',
  },
  title: 'Software Development Services | Custom, AI, API, ERP | Syntecho',
  description:
    'Professional software development services including custom applications, AI automation, API integration, ERP consulting, and business systems engineering. Get a free assessment.',
  keywords:
    'software development services, custom software development, software consulting, web application development, SaaS development',
  openGraph: {
    images: ogImage('Software Development Services | Syntecho', '/services'),
    title: 'Software Development Services | Syntecho',
    description: 'Full-cycle software engineering services for growing businesses',
    type: 'website',
  },
};

const coreServices = [
  {
    title: 'Business Systems Engineering',
    description:
      'We audit, architect, and connect your CRM, billing, and operations into a unified system. Stop managing disconnected tools and start running a real business engine.',
    highlights: ['Systems Audit', 'CRM Architecture', 'Data Pipeline Design', 'Tool Consolidation'],
    href: '/services/business-systems-engineering',
  },
  {
    title: 'Custom Software Development Services',
    description:
      'Web apps, SaaS platforms, and internal tools built with modern frameworks. From MVP to enterprise scale, we write clean code that ships fast.',
    highlights: ['Web Applications', 'SaaS Platforms', 'Internal Tools', 'E-Commerce'],
    href: '/services/custom-software-development-services',
  },
  {
    title: 'API Integration Services',
    description:
      'API integrations, workflow automation, and AI-powered processes that eliminate manual data entry and keep your entire stack in sync.',
    highlights: ['API Integrations', 'Workflow Automation', 'AI Processes', 'Data Sync'],
    href: '/services/api-integration-services',
  },
  {
    title: 'Portal Development Services',
    description:
      'Client portals, admin dashboards, and reporting interfaces that give your team and customers real-time visibility into what matters.',
    highlights: ['Client Portals', 'Admin Dashboards', 'Reporting', 'Self-Service Tools'],
    href: '/services/portal-development-services',
  },
  {
    title: 'AI Automation Services',
    description:
      'AI-powered automation, intelligent routing, and workflow optimization that reduce manual work, improve consistency, and scale operations.',
    highlights: ['AI Automation', 'Intelligent Routing', 'Workflow Optimization', 'Scaling'],
    href: '/services/ai-automation-services',
  },
];

const specializedServices = [
  {
    title: 'Custom Application Development',
    description:
      'Bespoke software built exactly for your unique business processes. When off-the-shelf solutions do not fit, we build what you need.',
    highlights: ['Bespoke Software', 'Industry-Specific', 'Full Ownership'],
    href: '/services/custom-application-development',
  },
  {
    title: 'Software Development Consulting',
    description:
      'Strategic technology guidance including architecture consulting, vendor selection, team building, and fractional CTO services.',
    highlights: ['Tech Strategy', 'Architecture Review', 'Fractional CTO'],
    href: '/services/software-development-consulting',
  },
  {
    title: 'Odoo Consulting',
    description:
      'Expert Odoo ERP/CRM implementation consulting, module selection, and optimization strategy for businesses standardizing on the Odoo platform.',
    highlights: ['Odoo Implementation', 'Module Strategy', 'ERP Consulting'],
    href: '/services/odoo-consulting',
  },
  {
    title: 'Odoo Integration Services',
    description:
      'Custom Odoo integrations, third-party system connections, and API development for businesses extending their Odoo platform.',
    highlights: ['Odoo Implementation', 'Custom Modules', 'Third-Party Integration'],
    href: '/services/odoo-integration-services',
  },
];

function serviceBody(description: string, highlights: string[]): ReactNode {
  return (
    <div className="flex flex-col gap-4">
      <p>{description}</p>
      <div className="flex flex-wrap gap-2">
        {highlights.map((highlight) => (
          <span
            key={highlight}
            className="rounded-full px-3 py-1 text-[13px] font-medium"
            style={{ background: 'var(--rd-paper)', color: 'var(--rd-text-2)', boxShadow: '0 0 0 1px var(--rd-line) inset' }}
          >
            {highlight}
          </span>
        ))}
      </div>
      <span className="inline-flex items-center gap-1.5 text-[14px] font-medium" style={{ color: 'var(--rd-accent)' }}>
        Learn more <ArrowRight className="h-4 w-4" />
      </span>
    </div>
  );
}

export default function ServicesPage() {
  return (
    <>
      <PageHero
        kicker="Services"
        title="Full-Cycle Software Engineering Services"
        description="From custom software and AI automation to ERP implementation and platform integrations — we build the systems that power business operations."
        bullets={[
          'Custom software, SaaS, and internal tools built to spec',
          'AI automation and intelligent workflow systems',
          'ERP implementation and business platform integrations',
          'Dedicated engineering teams and fractional CTO services',
        ]}
        cta={{ label: 'Start a Project', href: '/contact' }}
        secondary={{ label: 'Free Assessment', href: '/tools/ai-readiness-assessment' }}
        aside={
          <dl className="hidden grid-cols-2 gap-4 lg:grid">
            {[
              { value: '50+', label: 'Projects' },
              { value: '99%', label: 'Retention' },
              { value: '4-8mo', label: 'Time to Launch' },
              { value: '24/7', label: 'Support' },
            ].map((s) => (
              <div key={s.label} className="rd-card rd-card-dark flex flex-col gap-2 p-6">
                <dd className="order-1 text-[40px] font-medium leading-none tracking-[-0.03em] text-white">{s.value}</dd>
                <dt className="order-2 text-[14px]" style={{ color: 'var(--rd-on-dark-3)' }}>
                  {s.label}
                </dt>
              </div>
            ))}
          </dl>
        }
      />

      <Section tone="white" title="Core Services">
        <FeatureGrid
          items={coreServices.map((service) => ({
            title: service.title,
            description: serviceBody(service.description, service.highlights),
            href: service.href,
          }))}
        />
      </Section>

      <Section tone="paper" title="Specialized Services">
        <FeatureGrid
          cols={4}
          items={specializedServices.map((service) => ({
            title: service.title,
            description: serviceBody(service.description, service.highlights),
            href: service.href,
          }))}
        />
      </Section>

      <CtaBand
        title="Not sure which service you need?"
        text="Talk to our engineers. We'll assess your systems and recommend the right approach."
        action={<CtaLink href="/contact">Talk to an Engineer</CtaLink>}
      />
    </>
  );
}
