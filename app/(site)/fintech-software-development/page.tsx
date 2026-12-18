import type { Metadata } from 'next';
import { CheckCircle2, Lock, TrendingUp, BarChart3, Users, Zap } from 'lucide-react';
import { HeroWithAnimation } from '@/components/hero-with-animation';
import { RelatedServices, type RelatedItem } from '@/components/related-services';
import { AreasWeServe } from '@/components/areas-we-serve';
import { Section, FeatureGrid, Split, CheckList, CtaBand, CtaLink } from '@/components/redesign/kit/blocks'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  alternates: {
    canonical: '/fintech-software-development',
  },
  title: 'Fintech Software Development Company in USA | Syntecho',
  description:
    'Unlock your fintech potential with Syntecho, a premier software development company in the USA. Experience innovation and excellence in every project.',
  keywords:
    'fintech software development, fintech development company, banking software development, financial software, payment systems, financial technology',
  openGraph: {
    images: ogImage('Fintech Software Development Company in USA | Syntecho', '/fintech-software-development'),
    title: 'Fintech Software Development Company in USA | Syntecho',
    description:
      'Unlock your fintech potential with Syntecho, a premier software development company in the USA. Experience innovation and excellence in every project.',
    type: 'website',
  },
};

const servicesOffered = [
  {
    icon: Lock,
    title: 'Secure Payment Systems',
    description:
      'Build PCI-DSS compliant payment processing systems, gateway integrations, and real-time transaction pipelines with full fraud detection hooks.',
  },
  {
    icon: TrendingUp,
    title: 'Investment Platforms',
    description:
      'Develop portfolio management, trading, and robo-advisory applications with real-time market data feeds and regulatory-compliant transaction records.',
  },
  {
    icon: BarChart3,
    title: 'Banking & Lending',
    description:
      'Architect core banking modules, loan origination systems, and underwriting workflows built for regulatory compliance and high transaction volumes.',
  },
  {
    icon: Users,
    title: 'Digital Wallets & Payments',
    description:
      'Create mobile and web wallet experiences with P2P transfers, QR payments, and virtual card issuance integrated with payment rails.',
  },
  {
    icon: Zap,
    title: 'Regulatory Compliance',
    description:
      'Embed KYC/AML checks, audit trails, and compliance reporting directly into your financial platform architecture from day one.',
  },
  {
    icon: CheckCircle2,
    title: 'Financial Integration',
    description:
      'Connect your fintech platform to banking APIs, accounting systems, and payment networks via secure, well-monitored API integrations.',
  },
];

const relatedServices: RelatedItem[] = [
  {
    title: 'Custom Software Development',
    description: 'Enterprise-grade platforms built to your exact specifications when off-the-shelf tools fall short.',
    href: '/',
  },
  {
    title: 'API Integration Services',
    description: 'Connect payment gateways, banking APIs, and financial data providers into a unified system.',
    href: '/it-services/',
  },
  {
    title: 'Cloud Migration',
    description:
      'Move financial infrastructure to compliant cloud environments with zero downtime and full data integrity.',
    href: '/cloud-migration/',
  },
];

const areasWeServeLocations = [
  { name: 'Chicago', href: '/fintech-software-development/chicago' },
  { name: 'Cleveland', href: '/fintech-software-development/cleveland' },
  { name: 'Dallas', href: '/fintech-software-development/dallas' },
  { name: 'Houston', href: '/fintech-software-development/houston' },
  { name: 'New York', href: '/fintech-software-development/new-york' },
  { name: 'Nashville', href: '/fintech-software-development/nashville' },
  { name: 'Orlando', href: '/fintech-software-development/orlando' },
  { name: 'Raleigh', href: '/fintech-software-development/raleigh' },
  { name: 'Tampa', href: '/fintech-software-development/tampa' },
  { name: 'West Palm Beach', href: '/fintech-software-development/west-palm-beach' },
]

export default function FintechSoftwareDevPage() {
  return (
    <main>
      <HeroWithAnimation
        title="Fintech Software Development Company in United States"
        description="Syntecho builds secure, compliant fintech solutions for payments, banking, and investments. From payment processors to investment platforms, we deliver technology that powers financial services."
        bullets={[
          'PCI-DSS compliant payment processing and gateway integrations',
          'Fraud detection and real-time transaction monitoring',
          'Open banking and financial data API integrations',
          'Regulatory compliance for SOX, PCI, and financial standards',
        ]}
        primaryCTA={{ text: 'Get a Quote', href: '/contact' }}
        secondaryCTA={{ text: 'Learn More', href: '#services' }}
        animationType="system"
      />

      <Section id="services" tone="white" kicker="Services" title="Fintech Development Expertise">
        <FeatureGrid items={servicesOffered.map((sv) => ({ title: sv.title, description: sv.description }))} />
      </Section>

      <Split tone="paper" title="Why Choose Syntecho for Fintech Development" scene="fintech">
        <CheckList
          cols={1}
          items={[
            'Financial services industry expertise',
            'Regulatory compliance knowledge (PCI, SOX, AML)',
            'Enterprise-grade security and encryption',
            'Real-time transaction processing',
            'High availability and uptime guarantees',
            'Integration with financial networks',
          ]}
        />
      </Split>

      <CtaBand
        title="Ready to Build Fintech Innovation?"
        text="Let's create fintech solutions that serve your customers securely and compliantly."
        action={<CtaLink href="/contact">Start Your Fintech</CtaLink>}
      />

      <RelatedServices items={relatedServices} />
      <AreasWeServe
        locations={areasWeServeLocations}
        subtitle="Explore our fintech software development coverage across key U.S. markets"
      />
    </main>
  );
}
