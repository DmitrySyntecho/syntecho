'use client';

import Link from 'next/link';
import { useState } from 'react';
import {
  ArrowRight,
  BarChart3,
  Brain,
  CheckCircle2,
  ChevronRight,
  Layers,
  MapPin,
  MonitorSmartphone,
  Search,
  ShieldCheck,
  Sparkles,
  Workflow,
} from 'lucide-react';
import { FadeIn } from '@/components/fade-in';
import { QuoteFormModal } from '@/components/quote-form-modal';
import { Breadcrumbs } from '@/components/breadcrumbs';
import { ServiceFAQ } from '@/components/service-faq';
import { newYorkFaqs } from './content';

const trustStats = [
  { value: '50+', label: 'Products Shipped', sub: 'Across web, mobile, and SaaS' },
  { value: 'Senior-led', label: 'Delivery Ownership', sub: 'Architecture through launch' },
  { value: 'FinTech · Media · SaaS', label: 'NYC Industry Context', sub: 'Relevant product experience' },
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
  const [modalOpen, setModalOpen] = useState(false);
  const [activeTechTab, setActiveTechTab] = useState(0);

  return (
    <>
      <section className="relative overflow-hidden pt-28 pb-20 lg:pt-36 lg:pb-28">
        <div className="pointer-events-none absolute inset-0">
          <div className="grid-pattern absolute inset-0" />
          <div
            className="absolute inset-0"
            style={{
              background:
                'radial-gradient(ellipse 70% 50% at 50% 40%, oklch(0.58 0.23 290 / 0.15) 0%, transparent 70%)',
            }}
          />
        </div>

        <div className="relative mx-auto max-w-7xl px-6">
          <FadeIn>
            <Breadcrumbs items={[{ label: 'Syntecho', href: '/' }, { label: 'New York' }]} />
          </FadeIn>

          <div className="grid items-center gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16">
            <div className="flex flex-col gap-5">
              <FadeIn>
                <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3 py-1">
                  <MapPin className="h-3.5 w-3.5 text-primary" />
                  <span className="text-xs font-medium uppercase tracking-wider text-primary">
                    Software Development Company · NYC
                  </span>
                </div>
              </FadeIn>

              <FadeIn delay={100}>
                <h1 className="text-4xl font-bold leading-[1.05] tracking-tight text-foreground text-balance md:text-5xl lg:text-[3.35rem]">
                  Software Development Company in New York Built for Business Growth
                </h1>
              </FadeIn>

              <FadeIn delay={180}>
                <p className="max-w-2xl text-lg leading-relaxed text-muted-foreground">
                  From fintech platforms to media applications and SaaS products, New York teams need software designed
                  for reliable delivery and long-term growth. Syntecho provides custom software development for New York
                  companies with senior engineering leadership across web, mobile, and platform products.
                </p>
              </FadeIn>

              <FadeIn delay={250}>
                <ul className="space-y-2.5">
                  {[
                    'Custom web, mobile, and SaaS product development',
                    'Senior engineering experience across fintech, media, and SaaS',
                    'From MVP development through product scaling with delivery ownership',
                  ].map((item) => (
                    <li key={item} className="flex items-center gap-2.5 text-sm text-foreground/70">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-primary" />
                      {item}
                    </li>
                  ))}
                </ul>
              </FadeIn>

              <FadeIn delay={320}>
                <div className="pt-2">
                  <button onClick={() => setModalOpen(true)} className="btn-primary gap-2">
                    Get a Free Consultation
                    <ArrowRight className="h-5 w-5" />
                  </button>
                  <p className="microcopy">Free project consultation · Response within 1 business day</p>
                </div>
              </FadeIn>
            </div>

            <FadeIn delay={200} className="grid gap-4 sm:grid-cols-2">
              {trustStats.map((stat) => (
                <div key={stat.label} className="rounded-xl border border-border/50 bg-card/60 p-6 backdrop-blur-sm">
                  <div className="gradient-text-bright text-2xl font-bold md:text-3xl">{stat.value}</div>
                  <div className="mt-2 text-sm font-semibold text-foreground">{stat.label}</div>
                  <div className="mt-1 text-xs leading-relaxed text-muted-foreground">{stat.sub}</div>
                </div>
              ))}
            </FadeIn>
          </div>
        </div>
      </section>

      <section className="border-t border-border/30 py-12">
        <div className="mx-auto max-w-7xl px-6">
          <FadeIn className="rounded-2xl border border-border/50 bg-secondary/30 p-8 lg:p-10">
            <div className="grid gap-6 lg:grid-cols-[0.6fr_1.4fr] lg:items-start">
              <div>
                <div className="text-sm font-medium uppercase tracking-[0.2em] text-primary">Trust Bar</div>
                <div className="mt-3 flex items-end gap-2">
                  <span className="text-4xl font-bold text-foreground">4.9</span>
                  <span className="pb-1 text-sm text-muted-foreground">client-rated delivery quality</span>
                </div>
              </div>
              <p className="text-base leading-relaxed text-muted-foreground">
                A software development company in New York should bring senior engineering leadership, delivery
                ownership, and relevant industry experience. Software development companies in NYC are easy to find. The
                harder part is finding a team that stays accountable from discovery through launch.
              </p>
            </div>
          </FadeIn>
        </div>
      </section>

      <section className="border-t border-border/30 py-20">
        <div className="mx-auto max-w-7xl px-6">
          <FadeIn>
            <span className="text-sm font-medium uppercase tracking-[0.2em] text-primary">Pain Points</span>
            <h2 className="mt-4 text-3xl font-bold text-foreground text-balance">
              Why Software Projects Stall in New York
            </h2>
            <p className="mt-4 max-w-3xl text-lg leading-relaxed text-muted-foreground">
              Many vendors are willing to take on a project. Fewer provide consistent ownership through delivery and
              launch. These are some of the issues we are often asked to address.
            </p>
          </FadeIn>

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {painPoints.map((item, index) => (
              <FadeIn key={item.title} delay={index * 50}>
                <div className="h-full rounded-2xl border border-border/50 bg-background/60 p-6">
                  <h3 className="text-lg font-bold text-foreground">{item.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{item.description}</p>
                </div>
              </FadeIn>
            ))}
          </div>

          <FadeIn delay={200}>
            <p className="mt-10 max-w-4xl text-sm leading-relaxed text-foreground/70">
              Each issue comes back to the experience, continuity, and ownership of the delivery team. That is what a
              reliable software development company in New York should get right.
            </p>
          </FadeIn>
        </div>
      </section>

      <section className="border-t border-border/30 py-20">
        <div className="mx-auto max-w-7xl px-6">
          <FadeIn>
            <span className="text-sm font-medium uppercase tracking-[0.2em] text-primary">Services</span>
            <h2 className="mt-4 text-3xl font-bold text-foreground text-balance">
              Our Software Development Services in New York
            </h2>
            <p className="mt-3 text-lg text-muted-foreground">Product engineering across web, mobile, and platforms.</p>
          </FadeIn>

          <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <FadeIn key={service.title} delay={index * 40}>
                  <Link
                    href={service.href}
                    className="group flex h-full flex-col rounded-xl border border-border/50 bg-background/50 p-6 transition-all hover:border-primary/50 hover:bg-primary/5"
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                      <Icon className="h-5 w-5 text-primary" />
                    </div>
                    <h3 className="mt-4 font-bold text-foreground transition-colors group-hover:text-primary">
                      {service.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{service.description}</p>
                    <div className="mt-auto pt-4 text-sm font-semibold text-primary">
                      Learn more
                      <ChevronRight className="ml-1 inline h-4 w-4" />
                    </div>
                  </Link>
                </FadeIn>
              );
            })}
          </div>
        </div>
      </section>

      <section className="border-t border-border/30 bg-secondary/30 py-20">
        <div className="mx-auto max-w-7xl px-6">
          <FadeIn>
            <span className="text-sm font-medium uppercase tracking-[0.2em] text-primary">Why Syntecho</span>
            <h2 className="mt-4 text-3xl font-bold text-foreground text-balance">
              What Sets Syntecho Apart as a Software Development Company in New York
            </h2>
          </FadeIn>

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {differentiators.map((item, index) => (
              <FadeIn key={item.title} delay={index * 50}>
                <div className="flex gap-4 rounded-2xl border border-border/40 bg-background/60 p-6">
                  <ShieldCheck className="mt-0.5 h-6 w-6 shrink-0 text-primary" />
                  <div>
                    <h3 className="font-bold text-foreground">{item.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.description}</p>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-border/30 py-20">
        <div className="mx-auto max-w-7xl px-6">
          <FadeIn>
            <span className="text-sm font-medium uppercase tracking-[0.2em] text-primary">How We Work</span>
            <h2 className="mt-4 text-3xl font-bold text-foreground text-balance">How We Build</h2>
          </FadeIn>

          <div className="mt-12 grid gap-6 lg:grid-cols-5">
            {processSteps.map((step, index) => (
              <FadeIn key={step.number} delay={index * 60}>
                <div className="h-full rounded-2xl border border-border/50 bg-background/60 p-6">
                  <div className="text-xs font-bold tracking-[0.2em] text-primary">{step.number}</div>
                  <h3 className="mt-3 text-lg font-bold text-foreground">{step.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{step.description}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-border/30 py-20">
        <div className="mx-auto max-w-7xl px-6">
          <FadeIn>
            <span className="text-sm font-medium uppercase tracking-[0.2em] text-primary">Tech Stack</span>
            <h2 className="mt-4 text-3xl font-bold text-foreground text-balance">
              Technologies We Use to Build and Scale Products
            </h2>
          </FadeIn>

          <FadeIn delay={100}>
            <div className="mt-10 flex flex-wrap gap-2">
              {techTabs.map((tab, index) => (
                <button
                  key={tab.label}
                  type="button"
                  onClick={() => setActiveTechTab(index)}
                  className={`rounded-full border px-4 py-2 text-sm font-medium transition-all ${
                    activeTechTab === index
                      ? 'border-primary bg-primary/10 text-primary'
                      : 'border-border/50 bg-background/50 text-foreground/70 hover:border-primary/40 hover:text-foreground'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </FadeIn>

          <FadeIn delay={150}>
            <div className="mt-8 rounded-2xl border border-border/50 bg-card/60 p-8">
              <div className="flex items-center gap-3">
                <BarChart3 className="h-5 w-5 text-primary" />
                <h3 className="text-xl font-bold text-foreground">{techTabs[activeTechTab].label}</h3>
              </div>
              <div className="mt-6 flex flex-wrap gap-3">
                {techTabs[activeTechTab].items.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-border/50 bg-background px-4 py-2 text-sm text-foreground/80"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      <section className="border-t border-border/30 py-20">
        <div className="mx-auto max-w-7xl px-6">
          <FadeIn className="rounded-2xl border border-border/50 bg-gradient-to-r from-primary/10 to-primary/5 p-10 lg:p-14">
            <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
              <div>
                <span className="text-sm font-medium uppercase tracking-[0.2em] text-primary">Case Studies</span>
                <h2 className="mt-4 text-3xl font-bold text-foreground text-balance">
                  See How We Deliver Across Industries
                </h2>
                <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted-foreground">
                  Review our software delivery work to see how we approach product engineering, business systems, and
                  platform modernization.
                </p>
              </div>
              <div className="flex flex-col gap-4 sm:flex-row lg:justify-end">
                <Link
                  href="/work"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-6 py-3 text-base font-medium text-primary-foreground transition-all hover:bg-primary/90 hover:shadow-lg hover:shadow-primary/25"
                >
                  View Case Studies
                  <ArrowRight className="h-5 w-5" />
                </Link>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      <section className="border-t border-border/30 py-20">
        <div className="mx-auto max-w-4xl px-6">
          <FadeIn className="text-center">
            <span className="text-sm font-medium uppercase tracking-[0.2em] text-primary">FAQ</span>
            <h2 className="mt-4 text-3xl font-bold text-foreground text-balance">
              Questions About Working With a New York Software Development Company
            </h2>
          </FadeIn>

          <ServiceFAQ faqs={newYorkFaqs} />
        </div>
      </section>

      <section className="relative border-t border-border/30 py-24">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent" />
        </div>
        <div className="relative mx-auto max-w-3xl px-6 text-center">
          <FadeIn>
            <span className="text-sm font-medium uppercase tracking-[0.2em] text-primary">Start Here</span>
            <h2 className="mt-4 text-3xl font-bold text-foreground text-balance md:text-4xl">
              Build Your Product With an Experienced New York Software Team
            </h2>
            <p className="mx-auto mt-4 max-w-2xl leading-relaxed text-muted-foreground">
              Tell us what you are building. Senior engineers will help define the scope for a web, mobile, or SaaS
              product before we prepare a proposal.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <button onClick={() => setModalOpen(true)} className="btn-primary gap-2">
                Get a Free Consultation
                <ArrowRight className="h-4 w-4" />
              </button>
              <Link
                href="/work"
                className="inline-flex items-center gap-2 rounded-xl border border-primary/50 px-7 py-3.5 text-sm font-semibold text-primary transition-all hover:bg-primary/10"
              >
                View Our Work
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>

      <QuoteFormModal isOpen={modalOpen} onClose={() => setModalOpen(false)} />
    </>
  );
}
