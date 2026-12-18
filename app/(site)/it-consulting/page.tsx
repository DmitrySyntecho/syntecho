import type { Metadata } from 'next';
import { CheckCircle2, Users, Target, TrendingUp, Zap, BarChart3 } from 'lucide-react';
import { HeroWithAnimation } from '@/components/hero-with-animation';
import { RelatedServices, type RelatedItem } from '@/components/related-services';
import { AreasWeServe } from '@/components/areas-we-serve';
import { Section, FeatureGrid, Split, CheckList, CtaBand, CtaLink } from '@/components/redesign/kit/blocks';

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/it-consulting',
  },
  title: 'IT consulting company in USA | Syntecho',
  description:
    'Unlock the potential of your business with our specialized IT consulting and managed services. Improve efficiency and security with our committed team based in USA',
  keywords:
    'IT consulting, IT consulting company, IT support, IT support for small business, IT management company, IT consulting services, managed IT support',
  openGraph: {
    images: ogImage('IT consulting company in USA | Syntecho', '/it-consulting'),
    title: 'IT consulting company in USA | Syntecho',
    description:
      'Unlock the potential of your business with our specialized IT consulting and managed services. Improve efficiency and security with our committed team based in USA',
    type: 'website',
  },
};

const servicesOffered = [
  {
    icon: Target,
    title: 'Technology Strategy',
    description:
      'We build multi-year technology roadmaps that align your IT investments with business goals, helping you prioritize initiatives and avoid costly missteps.',
  },
  {
    icon: TrendingUp,
    title: 'Digital Transformation',
    description:
      'We guide organizations through modernizing legacy systems, automating manual processes, and adopting new technologies without disrupting day-to-day operations.',
  },
  {
    icon: Users,
    title: 'IT Assessments',
    description:
      'Comprehensive audits of your existing infrastructure, security posture, and software stack — with a clear report on gaps, risks, and improvement priorities.',
  },
  {
    icon: Zap,
    title: 'Cloud Strategy',
    description:
      'We evaluate your workloads and design a cloud adoption plan that balances performance, cost, and security across AWS, Azure, or Google Cloud.',
  },
  {
    icon: BarChart3,
    title: 'Cost Optimization',
    description:
      'Identify overspend in licensing, infrastructure, and vendor contracts, then implement changes that reduce IT costs without sacrificing capability or reliability.',
  },
  {
    icon: CheckCircle2,
    title: 'Change Management',
    description:
      'Structured plans to manage the people side of technology change — including training, communication, and adoption strategies that make transitions stick.',
  },
];

const relatedServices: RelatedItem[] = [
  {
    title: 'IT Services',
    description:
      'Ongoing managed IT support covering helpdesk, network monitoring, device management, and proactive maintenance for your entire team.',
    href: '/it-services/',
  },
  {
    title: 'Custom Software Development',
    description:
      'Purpose-built web and backend applications designed around your workflows — from internal tools to customer-facing platforms.',
    href: '/',
  },
  {
    title: 'Cloud Migration',
    description:
      'End-to-end migration of on-premise servers, databases, and applications to the cloud with minimal downtime and a validated cutover plan.',
    href: '/cloud-migration/',
  },
];

export default function ITConsultingPage() {
  return (
    <main>
      <HeroWithAnimation
        title="IT Consulting & Managed Service Company in United States"
        description="Strategic IT consulting that aligns technology with your business goals. We help you navigate digital transformation, optimize costs, and build resilient infrastructure."
        bullets={[
          'Technology roadmaps aligned with your business objectives',
          'Digital transformation strategy and execution planning',
          'IT infrastructure audits and cost optimization',
          'Vendor selection, procurement, and implementation support',
        ]}
        primaryCTA={{ text: 'Get a Quote', href: '/contact' }}
        secondaryCTA={{ text: 'Learn More', href: '#services' }}
        animationType="code"
      />

      <Section id="services" tone="white" kicker="Services" title="IT Consulting Expertise">
        <FeatureGrid items={servicesOffered.map((service) => ({ title: service.title, description: service.description }))} />
      </Section>

      <Split tone="paper" kicker="Why Syntecho" title="Why Choose Our IT Consulting" scene="consulting">
        <CheckList
          cols={1}
          items={[
            'Proven consulting experience across industries',
            'Vendor-independent recommendations',
            'Clear, actionable roadmaps',
            'ROI-focused solutions',
            'Ongoing advisory and support',
            'Smooth implementation assistance',
          ]}
        />
      </Split>

      <CtaBand
        title="Ready to Transform Your IT Strategy?"
        text="Let's discuss how IT consulting can unlock growth and efficiency in your organization."
        action={<CtaLink href="/contact">Schedule a Strategy Call</CtaLink>}
      />

      <RelatedServices items={relatedServices} />
      <AreasWeServe />
    </main>
  );
}
