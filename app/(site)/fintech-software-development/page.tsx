import type { Metadata } from 'next';
import { CheckCircle2, Lock, TrendingUp, BarChart3, Users, Zap } from 'lucide-react';
import Link from 'next/link';
import { HeroWithAnimation } from '@/components/hero-with-animation';
import { RelatedServices, type RelatedItem } from '@/components/related-services';
import { AreasWeServe } from '@/components/areas-we-serve';
import { FadeIn } from '@/components/fade-in';
import { ArrowRight } from 'lucide-react';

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

      <section id="services" className="py-20 border-t border-border/30">
        <div className="mx-auto max-w-7xl px-6">
          <FadeIn>
            <span className="text-sm font-medium uppercase tracking-[0.2em] text-primary">Services</span>
            <h2 className="mt-4 text-3xl font-bold text-foreground text-balance">Fintech Development Expertise</h2>
          </FadeIn>

          <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {servicesOffered.map((service, idx) => {
              const Icon = service.icon;
              return (
                <FadeIn key={idx} delay={idx * 0.05}>
                  <div className="rounded-xl border border-border/50 bg-background/50 p-6 h-full hover:border-primary/50 hover:bg-primary/5 transition-all">
                    <Icon className="h-10 w-10 text-primary mb-4" />
                    <h3 className="text-lg font-bold text-foreground mb-2">{service.title}</h3>
                    <p className="text-muted-foreground">{service.description}</p>
                  </div>
                </FadeIn>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-20 border-t border-border/30 bg-secondary/30">
        <div className="mx-auto max-w-7xl px-6">
          <FadeIn>
            <h2 className="text-3xl font-bold text-foreground text-balance">
              Why Choose Syntecho for Fintech Development
            </h2>
          </FadeIn>

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {[
              'Financial services industry expertise',
              'Regulatory compliance knowledge (PCI, SOX, AML)',
              'Enterprise-grade security and encryption',
              'Real-time transaction processing',
              'High availability and uptime guarantees',
              'Integration with financial networks',
            ].map((benefit, idx) => (
              <FadeIn key={idx} delay={idx * 0.05}>
                <div className="flex gap-4">
                  <CheckCircle2 className="h-6 w-6 text-primary shrink-0 mt-0.5" />
                  <p className="text-lg text-foreground">{benefit}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 border-t border-border/30">
        <div className="mx-auto max-w-7xl px-6">
          <FadeIn className="rounded-xl border border-border/50 bg-gradient-to-r from-primary/10 to-primary/5 p-12 md:p-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground text-balance">
              Ready to Build Fintech Innovation?
            </h2>
            <p className="mt-4 text-lg text-muted-foreground max-w-2xl">
              Let's create fintech solutions that serve your customers securely and compliantly.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3 text-base font-medium text-primary-foreground transition-all hover:bg-primary/90 hover:shadow-lg hover:shadow-primary/25"
              >
                Start Your Fintech <ArrowRight className="h-5 w-5" />
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>

      <RelatedServices items={relatedServices} />
      <AreasWeServe
        locations={areasWeServeLocations}
        subtitle="Explore our fintech software development coverage across key U.S. markets"
      />
    </main>
  );
}
