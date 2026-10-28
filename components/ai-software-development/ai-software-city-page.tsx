import Link from 'next/link';
import {
  AlertTriangle,
  ArrowRight,
  BarChart3,
  Brain,
  Building2,
  CheckCircle2,
  Cloud,
  Database,
  Landmark,
  Lightbulb,
  Smartphone,
  TrendingUp,
  Workflow,
  Zap,
} from 'lucide-react';
import { HeroWithAnimation } from '@/components/hero-with-animation';
import { RelatedServices, type RelatedItem } from '@/components/related-services';
import { FadeIn } from '@/components/fade-in';
import { ServiceFAQ } from '@/components/service-faq';
import { CityHubProcess } from '@/components/city/city-hub-process';
import { CityHubTechStack } from '@/components/city/city-hub-tech-stack';
import { CityHubCaseStudies } from '@/components/city/city-hub-case-studies';
import { ITCompanyHero } from '@/components/it-company/it-company-hero';
import type { CityHubTrustStat } from '@/components/city/city-hub-trust-stats';
import type { AICityPageConfig } from '@/lib/ai-software-development-city';

const heroBullets = [
  'Custom AI models trained on your specific business data',
  'Intelligent process automation to eliminate manual work',
  'Natural language processing and document extraction',
  'Seamless integration with your existing software stack',
];

const servicesOffered = [
  {
    icon: Brain,
    title: 'AI/ML Model Development',
    description:
      'Design and train custom machine learning models on your proprietary data, from classification and forecasting to NLP and recommendations.',
  },
  {
    icon: Workflow,
    title: 'Intelligent Workflow Automation',
    description:
      'Replace manual, rule-based processes with AI-assisted workflows that route, summarize, validate, and improve over time.',
  },
  {
    icon: BarChart3,
    title: 'Predictive Analytics',
    description:
      'Turn historical business data into forecasts, risk scoring, anomaly detection, and operational planning support.',
  },
  {
    icon: Zap,
    title: 'AI Chatbots & Assistants',
    description:
      'Deploy conversational AI agents for customer support, internal knowledge retrieval, and guided workflows.',
  },
  {
    icon: Lightbulb,
    title: 'Document Intelligence',
    description:
      'Extract, classify, summarize, and structure information from contracts, forms, tickets, and operational documents.',
  },
  {
    icon: TrendingUp,
    title: 'AI Strategy & Consulting',
    description:
      'Prioritize AI opportunities, validate feasibility, and build a roadmap from proof-of-concept to production deployment.',
  },
];

function getRelatedServices(config: AICityPageConfig): RelatedItem[] {
  return [
    {
      title: 'Custom Software Development',
      description: `Custom software delivery for ${config.city} businesses with systems built around real operations.`,
      href: `/${config.slug}`,
    },
    {
      title: 'Web Development',
      description: 'Web applications, internal tools, and platforms that connect cleanly with your AI workflows.',
      href: `/web-development/${config.slug}`,
    },
    {
      title: 'IT Consulting',
      description:
        'Technology strategy, architecture decisions, and delivery planning for AI and software initiatives.',
      href: `/it-consulting/${config.slug}`,
    },
  ];
}

function getDocumentServiceIcon(title: string) {
  if (title === 'Web Development') return Workflow;
  if (title === 'Mobile App Development') return Smartphone;
  if (title === 'Data Analytics') return Database;
  if (title === 'SaaS & Product Engineering') return Zap;
  if (title === 'Enterprise Software Development') return Building2;
  if (title === 'FinTech Software Development') return Landmark;
  if (title === 'Cloud Migration') return Cloud;
  if (title === 'Software Consulting') return Lightbulb;

  return Brain;
}

function getAiTrustStats(config: AICityPageConfig): CityHubTrustStat[] {
  if (config.documentContent?.heroTrustStats?.length) {
    return config.documentContent.heroTrustStats
  }

  const capabilityStat = config.documentContent?.trustBar.stats[2] ?? 'LLM · ML · Computer Vision · NLP';

  const marketFocus =
    config.city === 'New York'
      ? 'Fintech · Media · Enterprise'
      : config.city === 'Chicago'
        ? 'B2B · Manufacturing · Logistics'
        : config.city === 'Cleveland'
          ? 'Manufacturing · Health-Tech · Mid-Market'
          : config.city === 'Dallas'
            ? 'Growth-Stage · Enterprise · Product Teams'
            : 'Energy · Field Ops · Health-Tech';

  return [
    {
      value: '50+',
      label: 'AI/ML Solutions Shipped',
      sub: 'Across production AI systems, intelligent workflows, and applied ML engagements',
    },
    {
      value: 'Prototype to Production',
      label: 'Delivery Model',
      sub: 'Senior engineers stay involved from feasibility through deployment',
      valueClassName: 'text-base md:text-lg',
    },
    {
      value: capabilityStat,
      label: 'Core Capabilities',
      sub: 'Applied AI delivery across LLMs, machine learning, and production integrations',
      valueClassName: 'text-base md:text-lg',
    },
    {
      value: marketFocus,
      label: `${config.city} Business Focus`,
      sub: 'Designed for companies that need production-ready AI tied to real operations',
      valueClassName: 'text-base md:text-lg',
    },
  ];
}

export function AISoftwareCityPage({ config }: { config: AICityPageConfig }) {
  const relatedServices = getRelatedServices(config);
  const documentContent = config.documentContent;

  if (documentContent) {
    return (
      <main>
        <ITCompanyHero
          breadcrumbLabel={`AI Software Development in ${config.city}`}
          badge={documentContent.hero.badge}
          heading={documentContent.metadataH1}
          description={documentContent.hero.subtext}
          bullets={documentContent.hero.bullets}
          ctaLabel={documentContent.hero.ctaLabel}
          ctaMicrocopy={documentContent.hero.guarantee}
          trustStats={getAiTrustStats(config)}
        />

        <section className="border-t border-border/30 py-20">
          <div className="mx-auto max-w-7xl px-6">
            <FadeIn>
              <p className="mt-8 max-w-4xl text-lg leading-relaxed text-muted-foreground">
                {documentContent.trustBar.subtext}
              </p>
            </FadeIn>

            <FadeIn delay={80} className="mt-8 rounded-2xl border border-border/50 bg-secondary/30 p-8 lg:p-10">
              <div className="grid gap-6 lg:grid-cols-[0.55fr_1.45fr] lg:items-start">
                <div>
                  <div className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">Client Rating</div>
                  <div className="mt-3 flex items-end gap-2">
                    <span className="text-4xl font-bold text-foreground">{documentContent.trustBar.rating}</span>
                    <span className="pb-1 text-sm text-muted-foreground">delivery quality</span>
                  </div>
                </div>
                <p className="mb-0 max-w-none text-base leading-relaxed text-muted-foreground">
                  {documentContent.trustBar.trustLine}
                </p>
              </div>
            </FadeIn>
          </div>
        </section>

        <section className="border-t border-border/30 bg-[linear-gradient(180deg,rgba(124,58,237,0.05),rgba(124,58,237,0.02))] py-20">
          <div className="mx-auto max-w-7xl px-6">
            <FadeIn>
              <div className="max-w-4xl">
                <span className="text-sm font-medium uppercase tracking-[0.2em] text-primary">Common Challenges</span>
                <h2 className="mt-4 text-3xl font-bold text-balance text-foreground md:text-4xl">
                  {documentContent.painPoints.headline}
                </h2>
                <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
                  {documentContent.painPoints.narrative}
                </p>
              </div>
            </FadeIn>

            <div className="mt-12 grid gap-6 md:grid-cols-2">
              {documentContent.painPoints.cards.map((card, index) => (
                <FadeIn key={card.title} delay={index * 50}>
                  <div className="group relative h-full overflow-hidden rounded-3xl border border-primary/12 bg-white/90 p-7 shadow-[0_28px_80px_-50px_rgba(124,58,237,0.3)] backdrop-blur-sm transition-all hover:-translate-y-0.5 hover:border-primary/20 hover:shadow-[0_34px_90px_-50px_rgba(124,58,237,0.34)]">
                    <div className="absolute inset-x-0 top-0 h-1 from-primary/80 via-primary/40 to-transparent" />
                    <div className="flex items-start gap-4">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                        <AlertTriangle className="h-6 w-6" />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold leading-snug text-foreground">{card.title}</h3>
                        <p className="mt-3 text-sm leading-7 text-muted-foreground">{card.description}</p>
                      </div>
                    </div>
                  </div>
                </FadeIn>
              ))}
            </div>

            <FadeIn delay={120}>
              <div className="mt-10 max-w-4xl rounded-2xl p-6">
                <p className="mb-0 max-w-none text-base leading-relaxed text-muted-foreground">
                  {documentContent.painPoints.transition}
                </p>
              </div>
            </FadeIn>
          </div>
        </section>

        <section className="border-t border-border/30 py-20">
          <div className="mx-auto max-w-7xl px-6">
            <FadeIn>
              <h2 className="text-3xl font-bold text-balance text-foreground md:text-4xl">
                {documentContent.services.headline}
              </h2>
              <p className="mt-3 text-lg text-muted-foreground">{documentContent.services.subtext}</p>
            </FadeIn>

            <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {documentContent.services.cards.map((service, index) => {
                const Icon = getDocumentServiceIcon(service.title);
                const cardContent = (
                  <>
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                      <Icon className="h-5 w-5 text-primary" />
                    </div>
                    <h3 className="mt-4 font-bold text-foreground transition-colors group-hover:text-primary">
                      {service.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{service.description}</p>
                    {service.href ? (
                      <div className="mt-auto pt-4 text-sm font-semibold text-primary">
                        <span className="inline-flex items-center">
                          Learn more
                          <ArrowRight className="ml-2 h-4 w-4" />
                        </span>
                      </div>
                    ) : null}
                  </>
                );

                return (
                  <FadeIn key={service.title} delay={index * 40}>
                    {service.href ? (
                      <Link
                        href={service.href}
                        className="group flex h-full flex-col rounded-xl border border-border/50 bg-background/50 p-6 transition-all hover:border-primary/50 hover:bg-primary/5"
                      >
                        {cardContent}
                      </Link>
                    ) : (
                      <div className="group flex h-full flex-col rounded-xl border border-border/50 bg-background/50 p-6">
                        {cardContent}
                      </div>
                    )}
                  </FadeIn>
                );
              })}
            </div>
          </div>
        </section>

        <section className="border-t border-border/30 py-20">
          <div className="mx-auto max-w-7xl px-6">
            <FadeIn>
              <h2 className="text-3xl font-bold text-balance text-foreground md:text-4xl">
                {documentContent.solutionFeatures.headline}
              </h2>
            </FadeIn>

            <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
              {documentContent.solutionFeatures.features.map((feature, index) => (
                <FadeIn key={feature.title} delay={index * 45}>
                  <div className="h-full rounded-2xl border border-primary/12 bg-white/85 p-6 shadow-[0_24px_60px_-46px_rgba(124,58,237,0.18)] backdrop-blur-sm">
                    <CheckCircle2 className="h-8 w-8 text-primary" />
                    <h3 className="mt-4 text-lg font-bold text-foreground">{feature.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{feature.description}</p>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </section>

        <CityHubProcess
          title={documentContent.howWeWork.headline}
          steps={documentContent.howWeWork.steps.map((step, index) => ({
            number: `0${index + 1}`,
            title: step.title,
            description: step.description,
          }))}
        />

        <CityHubTechStack
          title="Tech Stack"
          tabs={documentContent.techStack.map((tab) => ({
            label: tab.label,
            items: tab.items,
          }))}
        />

        <CityHubCaseStudies
          title={documentContent.caseStudies.title}
          description={documentContent.caseStudies.description}
          href={documentContent.caseStudies.href}
          ctaLabel={documentContent.caseStudies.ctaLabel}
        />

        <section className="border-t border-border/30 py-20">
          <div className="mx-auto max-w-4xl px-6">
            <FadeIn className="text-center">
              <h2 className="text-3xl font-bold text-foreground text-balance">FAQ</h2>
            </FadeIn>

            <ServiceFAQ faqs={documentContent.faq} />
          </div>
        </section>

        <section className="border-t border-border/30 py-20">
          <div className="mx-auto max-w-7xl px-6">
            <FadeIn className="rounded-xl border border-border/50 bg-gradient-to-r from-primary/10 to-primary/5 p-12 md:p-16">
              <h2 className="text-3xl font-bold text-foreground text-balance md:text-4xl">
                {documentContent.ctaBanner.headline}
              </h2>
              <p className="mt-4 max-w-3xl text-lg text-muted-foreground">{documentContent.ctaBanner.subtext}</p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3 text-base font-medium text-primary-foreground transition-all hover:bg-primary/90 hover:shadow-lg hover:shadow-primary/25"
                >
                  {documentContent.hero.ctaLabel}
                  <ArrowRight className="h-5 w-5" />
                </Link>
              </div>
            </FadeIn>
          </div>
        </section>
      </main>
    );
  }

  return (
    <main>
      <HeroWithAnimation
        title={config.heroTitle}
        description={config.heroDescription}
        bullets={heroBullets}
        primaryCTA={{ text: 'Get a Quote', href: '/contact' }}
        secondaryCTA={{ text: 'Explore AI Strategy', href: `/it-consulting/${config.slug}` }}
        animationType="ai"
      />

      <section className="section-light border-t border-border/30 py-20">
        <div className="mx-auto max-w-7xl px-6">
          <FadeIn>
            <span className="text-sm font-medium uppercase tracking-[0.2em] text-primary">
              {config.city} AI Development
            </span>
            <h2 className="mt-4 text-3xl font-bold text-balance md:text-4xl" style={{ color: 'oklch(0.15 0.02 285)' }}>
              {config.introTitle}
            </h2>
          </FadeIn>

          <div className="mt-8 grid gap-12 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-16">
            <FadeIn delay={100}>
              <div className="space-y-5">
                {config.introParagraphs.map((paragraph) => (
                  <p
                    key={paragraph}
                    className="max-w-none text-lg leading-relaxed"
                    style={{ color: 'oklch(0.4 0.02 285)' }}
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            </FadeIn>

            <div className="grid gap-4">
              {config.industries.map((industry, index) => (
                <FadeIn key={industry.title} delay={160 + index * 70}>
                  <div className="rounded-2xl border border-primary/12 bg-white/85 p-6 shadow-[0_24px_60px_-46px_rgba(124,58,237,0.2)] backdrop-blur-sm">
                    <h3 className="mb-2 text-lg font-semibold text-foreground">{industry.title}</h3>
                    <p className="mb-0 max-w-none text-base leading-relaxed text-foreground/70">
                      {industry.description}
                    </p>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="services" className="border-t border-border/30 py-20">
        <div className="mx-auto max-w-7xl px-6">
          <FadeIn>
            <span className="text-sm font-medium uppercase tracking-[0.2em] text-primary">Services</span>
            <h2 className="mt-4 text-3xl font-bold text-foreground text-balance">AI & Machine Learning Expertise</h2>
          </FadeIn>

          <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {servicesOffered.map((service, idx) => {
              const Icon = service.icon;
              return (
                <FadeIn key={service.title} delay={idx * 40}>
                  <div className="h-full rounded-xl border border-border/50 bg-background/50 p-6 transition-all hover:border-primary/50 hover:bg-primary/5">
                    <Icon className="mb-4 h-10 w-10 text-primary" />
                    <h3 className="mb-2 text-lg font-bold text-foreground">{service.title}</h3>
                    <p className="mb-0 max-w-none text-muted-foreground">{service.description}</p>
                  </div>
                </FadeIn>
              );
            })}
          </div>
        </div>
      </section>

      <section className="border-t border-border/30 bg-secondary/30 py-20">
        <div className="mx-auto max-w-7xl px-6">
          <FadeIn>
            <h2 className="text-3xl font-bold text-foreground text-balance">
              Why {config.city} Businesses Choose Our AI Development
            </h2>
          </FadeIn>

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {config.benefits.map((benefit, idx) => (
              <FadeIn key={benefit} delay={idx * 45}>
                <div className="flex gap-4">
                  <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-primary" />
                  <p className="mb-0 max-w-none text-lg text-foreground">{benefit}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-border/30 py-20">
        <div className="mx-auto max-w-7xl px-6">
          <FadeIn className="rounded-xl border border-border/50 bg-gradient-to-r from-primary/10 to-primary/5 p-12 md:p-16">
            <h2 className="text-3xl font-bold text-foreground text-balance md:text-4xl">
              Ready to Leverage AI for Your {config.city} Business?
            </h2>
            <p className="mt-4 max-w-2xl text-lg text-muted-foreground">
              Let&apos;s discuss how applied AI can automate workflows, improve decisions, and support real operational
              growth.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3 text-base font-medium text-primary-foreground transition-all hover:bg-primary/90 hover:shadow-lg hover:shadow-primary/25"
              >
                Schedule Consultation <ArrowRight className="h-5 w-5" />
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>

      <RelatedServices items={relatedServices} />
    </main>
  );
}
