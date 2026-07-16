import Link from 'next/link';
import type { Metadata } from 'next';
import { ArrowRight } from 'lucide-react';
import { CityServiceHero } from '@/components/city/city-service-hero';

export const metadata: Metadata = {
  alternates: {
    canonical: '/saas-development/houston',
  },
  robots: {
    index: false,
    follow: false,
    googleBot: {
      index: false,
      follow: false,
    },
  },
  title: 'SaaS Development Company in Houston | Syntecho',
  description:
    'Syntecho provides SaaS development services for Houston founders and product teams building scalable cloud software.',
  keywords: 'saas development Houston, SaaS product development Houston, multi-tenant software Houston',
  openGraph: {
    title: 'SaaS Development Company in Houston | Syntecho',
    description:
      'Syntecho provides SaaS development services for Houston founders and product teams building scalable cloud software.',
    type: 'website',
    url: 'https://www.syntecho.com/saas-development/houston',
  },
};

export default function SaaSDevelopmentHoustonPage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-background via-background/95 to-background">
      <CityServiceHero
        service="SaaS Development"
        serviceSlug="saas-development"
        city="Houston"
        citySlug="houston"
        state="Texas"
        region="Houston and the Gulf Coast region"
        description="Syntecho provides SaaS development services for businesses in Houston and across the Gulf Coast region. We help founders and product teams move from MVP to scalable multi-tenant platforms with senior engineering leadership throughout delivery."
        bullets={[
          'MVP delivery for subscription and platform products',
          'Multi-tenant architecture built for long-term product scale',
          'Billing, onboarding, analytics, and admin tooling support',
          'Senior-led architecture, delivery, and growth planning',
        ]}
      />
      <section className="px-4 py-24">
        <div className="mx-auto max-w-4xl">
          <div className="prose prose-invert mb-12 max-w-none space-y-8">
            <section>
              <h2 className="mb-4 mt-8 text-3xl font-bold">SaaS Development Services for Houston Product Teams</h2>
              <p className="mb-4 leading-relaxed text-foreground/70">
                Houston is full of product companies and operational software teams that need to move quickly without
                making architectural decisions that become expensive later. Syntecho builds SaaS products with a
                delivery model that supports both early validation and long-term growth, from customer onboarding and
                billing to multi-tenant data structures and admin workflows.
              </p>
              <p className="mb-4 leading-relaxed text-foreground/70">
                We support greenfield builds, platform expansions, and inherited products that need clearer technical
                ownership, better architecture, or more consistent execution.
              </p>
            </section>

            <section>
              <h2 className="mb-4 mt-8 text-3xl font-bold">Why Houston SaaS Teams Choose Syntecho</h2>
              <ul className="list-disc space-y-2 pl-6 text-foreground/70">
                <li>
                  <strong>MVP to Scale Thinking:</strong> We design for launch today without blocking the next stage of
                  product growth.
                </li>
                <li>
                  <strong>Senior Product Engineering:</strong> Architecture and delivery decisions stay with experienced
                  engineers, not only project coordinators.
                </li>
                <li>
                  <strong>Execution Ownership:</strong> We help define priorities, scope releases, and keep product
                  delivery moving.
                </li>
                <li>
                  <strong>Operational Depth:</strong> Billing, analytics, permissions, and internal tooling are treated
                  as core product surfaces.
                </li>
                <li>
                  <strong>Long-Term Partnership:</strong> We can continue iterating after launch as the roadmap expands.
                </li>
              </ul>
            </section>

            <section>
              <h2 className="mb-4 mt-8 text-3xl font-bold">Where We Add Value</h2>
              <ul className="list-disc space-y-3 pl-6 text-foreground/70">
                <li>
                  <strong>Founders and Early Teams:</strong> MVP definition, architecture planning, and first-release
                  execution with clear scope and delivery ownership.
                </li>
                <li>
                  <strong>Growth-Stage SaaS:</strong> Product expansion, performance tuning, role permissions,
                  subscription workflows, and operational tooling that keeps pace with customer growth.
                </li>
                <li>
                  <strong>Legacy SaaS Products:</strong> Stabilization, inherited codebase cleanup, re-architecture, and
                  delivery process recovery when product momentum has slowed.
                </li>
              </ul>
            </section>

            <section>
              <h2 className="mb-4 mt-8 text-3xl font-bold">Other Services in Houston</h2>
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <Link
                  href="/houston"
                  className="rounded-lg border border-border p-4 transition-colors hover:border-primary/50"
                >
                  <h3 className="mb-1 font-bold">Custom Software Development</h3>
                  <p className="text-sm text-foreground/60">Full product engineering for Houston companies</p>
                </Link>
                <Link
                  href="/web-development/houston/"
                  className="rounded-lg border border-border p-4 transition-colors hover:border-primary/50"
                >
                  <h3 className="mb-1 font-bold">Web Development</h3>
                  <p className="text-sm text-foreground/60">Customer-facing and internal web platforms</p>
                </Link>
                <Link
                  href="/mobile-app-development/houston/"
                  className="rounded-lg border border-border p-4 transition-colors hover:border-primary/50"
                >
                  <h3 className="mb-1 font-bold">Mobile App Development</h3>
                  <p className="text-sm text-foreground/60">Companion apps and mobile product experiences</p>
                </Link>
                <Link
                  href="/ai-software-development/houston/"
                  className="rounded-lg border border-border p-4 transition-colors hover:border-primary/50"
                >
                  <h3 className="mb-1 font-bold">AI Software Development</h3>
                  <p className="text-sm text-foreground/60">AI features and automation for SaaS workflows</p>
                </Link>
                <Link
                  href="/enterprise-software-development/houston/"
                  className="rounded-lg border border-border p-4 transition-colors hover:border-primary/50"
                >
                  <h3 className="mb-1 font-bold">Enterprise Software Development</h3>
                  <p className="text-sm text-foreground/60">Integrations and complex business systems</p>
                </Link>
                <Link
                  href="/it-consulting/houston/"
                  className="rounded-lg border border-border p-4 transition-colors hover:border-primary/50"
                >
                  <h3 className="mb-1 font-bold">IT Consulting</h3>
                  <p className="text-sm text-foreground/60">Technical strategy and architecture guidance</p>
                </Link>
              </div>
            </section>
          </div>

          <div className="mt-12 flex gap-4">
            <Link
              href="/contact"
              className="flex items-center gap-2 rounded bg-primary px-6 py-3 font-bold text-primary-foreground"
            >
              Get a Free Consultation <ArrowRight size={18} />
            </Link>
            <Link href="/saas-development" className="rounded border-2 border-primary px-6 py-3 font-bold text-primary">
              View All SaaS Development Services
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
