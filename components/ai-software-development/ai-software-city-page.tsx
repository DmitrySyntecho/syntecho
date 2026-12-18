import { ArrowRight } from 'lucide-react';
import { HeroWithAnimation } from '@/components/hero-with-animation';
import { RelatedServices, type RelatedItem } from '@/components/related-services';
import { CityHubFaqSection } from '@/components/city/city-hub-faq';
import { Section, FeatureGrid, CheckList, CtaBand, CtaLink } from '@/components/redesign/kit/blocks';
import { Reveal } from '@/components/redesign/motion';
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

    title: 'AI/ML Model Development',
    description:
      'Design and train custom machine learning models on your proprietary data, from classification and forecasting to NLP and recommendations.',
  },
  {

    title: 'Intelligent Workflow Automation',
    description:
      'Replace manual, rule-based processes with AI-assisted workflows that route, summarize, validate, and improve over time.',
  },
  {

    title: 'Predictive Analytics',
    description:
      'Turn historical business data into forecasts, risk scoring, anomaly detection, and operational planning support.',
  },
  {

    title: 'AI Chatbots & Assistants',
    description:
      'Deploy conversational AI agents for customer support, internal knowledge retrieval, and guided workflows.',
  },
  {

    title: 'Document Intelligence',
    description:
      'Extract, classify, summarize, and structure information from contracts, forms, tickets, and operational documents.',
  },
  {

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

        <section className="rd rd-white py-20 md:py-24">
          <div className="rd-container grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:gap-16">
            <Reveal from="left">
              <p className="rd-lead" style={{ color: 'var(--rd-text-2)' }}>
                {documentContent.trustBar.subtext}
              </p>
            </Reveal>
            <Reveal from="right">
              <div className="rd-card rd-card-light flex flex-col gap-4 p-7">
                <span className="rd-kicker">
                  <span className="rd-shard" aria-hidden="true" />
                  Client Rating
                </span>
                <div className="flex items-end gap-2">
                  <span className="text-[44px] font-medium leading-none tracking-[-0.03em]">{documentContent.trustBar.rating}</span>
                  <span className="pb-1 text-[14px]" style={{ color: 'var(--rd-text-3)' }}>
                    delivery quality
                  </span>
                </div>
                <p className="rd-body" style={{ color: 'var(--rd-text-2)' }}>
                  {documentContent.trustBar.trustLine}
                </p>
              </div>
            </Reveal>
          </div>
        </section>

        <Section
          tone="paper"
          kicker="Common Challenges"
          title={documentContent.painPoints.headline}
          lead={documentContent.painPoints.narrative}
        >
          <FeatureGrid cols={2} items={documentContent.painPoints.cards} />
          <Reveal from="up">
            <p className="rd-lead max-w-[820px]" style={{ color: 'var(--rd-text-2)' }}>
              {documentContent.painPoints.transition}
            </p>
          </Reveal>
        </Section>

        <Section
          tone="white"
          kicker="Services"
          title={documentContent.services.headline}
          lead={documentContent.services.subtext}
        >
          <FeatureGrid
            items={documentContent.services.cards.map((service) => ({
              title: service.title,
              href: service.href,
              description: service.href ? (
                <>
                  <p>{service.description}</p>
                  <span className="mt-4 inline-flex items-center gap-2 text-[14px] font-medium" style={{ color: 'var(--rd-accent)' }}>
                    Learn more
                    <ArrowRight className="h-4 w-4" />
                  </span>
                </>
              ) : (
                service.description
              ),
            }))}
          />
        </Section>

        <Section tone="dark" kicker="Solution" title={documentContent.solutionFeatures.headline}>
          <FeatureGrid dark cols={4} items={documentContent.solutionFeatures.features} />
        </Section>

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

        <CityHubFaqSection title="FAQ" faqs={documentContent.faq} />

        <CtaBand
          title={documentContent.ctaBanner.headline}
          text={documentContent.ctaBanner.subtext}
          action={<CtaLink href="/contact">{documentContent.hero.ctaLabel}</CtaLink>}
        />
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

      <Section tone="white" kicker={`${config.city} AI Development`} title={config.introTitle}>
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-16">
          <Reveal from="left" className="flex flex-col gap-5">
            {config.introParagraphs.map((paragraph) => (
              <p key={paragraph} className="rd-lead" style={{ color: 'var(--rd-text-2)' }}>
                {paragraph}
              </p>
            ))}
          </Reveal>
          <div className="grid gap-4">
            {config.industries.map((industry, index) => (
              <Reveal key={industry.title} from="right" delay={index * 0.06}>
                <div className="rd-card rd-card-light flex flex-col gap-2 p-6">
                  <h3 className="rd-h3">{industry.title}</h3>
                  <p className="rd-body" style={{ color: 'var(--rd-text-2)' }}>
                    {industry.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </Section>

      <Section id="services" tone="paper" kicker="Services" title="AI & Machine Learning Expertise">
        <FeatureGrid items={servicesOffered} />
      </Section>

      <Section tone="white" title={`Why ${config.city} Businesses Choose Our AI Development`}>
        <CheckList items={config.benefits} />
      </Section>

      <CtaBand
        title={`Ready to Leverage AI for Your ${config.city} Business?`}
        text="Let's discuss how applied AI can automate workflows, improve decisions, and support real operational growth."
        action={<CtaLink href="/contact">Schedule Consultation</CtaLink>}
      />

      <RelatedServices items={relatedServices} />
    </main>
  );
}
