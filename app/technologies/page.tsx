import Link from 'next/link'
import type { Metadata } from 'next'
import { ArrowRight } from 'lucide-react'
import { FadeIn } from '@/components/fade-in'

export const metadata: Metadata = {
  title: 'Technologies - Vectris',
  description: 'Our tech stack: React, Next.js, Node.js, AWS, Cloudflare, HubSpot, Salesforce, Stripe, QuickBooks, and more.',
}

const categories = [
  {
    title: 'Frontend',
    description: 'Modern frameworks for fast, responsive, and accessible user interfaces.',
    techs: [
      { name: 'React', description: 'Component-based UI library' },
      { name: 'Next.js', description: 'Full-stack React framework' },
      { name: 'TypeScript', description: 'Type-safe JavaScript' },
      { name: 'Tailwind CSS', description: 'Utility-first styling' },
      { name: 'Vue.js', description: 'Progressive JavaScript framework' },
      { name: 'React Native', description: 'Cross-platform mobile apps' },
    ],
  },
  {
    title: 'Backend',
    description: 'Scalable server-side technologies for APIs, data processing, and business logic.',
    techs: [
      { name: 'Node.js', description: 'JavaScript runtime' },
      { name: 'Python', description: 'Data and automation' },
      { name: 'PHP', description: 'WordPress and legacy systems' },
      { name: 'Go', description: 'High-performance services' },
      { name: '.NET', description: 'Enterprise applications' },
      { name: 'GraphQL', description: 'Flexible API queries' },
    ],
  },
  {
    title: 'Databases',
    description: 'Reliable data storage solutions for every use case and scale.',
    techs: [
      { name: 'PostgreSQL', description: 'Relational database' },
      { name: 'MySQL', description: 'Proven relational database' },
      { name: 'MongoDB', description: 'Document database' },
      { name: 'Redis', description: 'In-memory data store' },
      { name: 'Elasticsearch', description: 'Search and analytics' },
      { name: 'DynamoDB', description: 'Serverless NoSQL' },
    ],
  },
  {
    title: 'Cloud & Infrastructure',
    description: 'Enterprise-grade hosting, CDN, and DevOps for reliability at any scale.',
    techs: [
      { name: 'AWS', description: 'Amazon Web Services' },
      { name: 'Azure', description: 'Microsoft Cloud' },
      { name: 'GCP', description: 'Google Cloud Platform' },
      { name: 'Cloudflare', description: 'CDN, WAF, DDoS protection' },
      { name: 'Docker', description: 'Containerization' },
      { name: 'Kubernetes', description: 'Container orchestration' },
      { name: 'Terraform', description: 'Infrastructure as Code' },
      { name: 'Vercel', description: 'Frontend deployment' },
    ],
  },
  {
    title: 'CRM & Marketing',
    description: 'Industry-leading platforms for sales, marketing, and customer management.',
    techs: [
      { name: 'HubSpot', description: 'Inbound marketing & CRM' },
      { name: 'Salesforce', description: 'Enterprise CRM' },
      { name: 'Marketo', description: 'Marketing automation' },
      { name: 'Segment', description: 'Customer data platform' },
      { name: 'Google Analytics', description: 'Web analytics' },
      { name: 'CallRail', description: 'Call tracking' },
    ],
  },
  {
    title: 'Payments & Finance',
    description: 'Payment processing and accounting integrations for automated financial workflows.',
    techs: [
      { name: 'Stripe', description: 'Payment processing' },
      { name: 'QuickBooks', description: 'Accounting software' },
      { name: 'Xero', description: 'Cloud accounting' },
      { name: 'PayPal', description: 'Digital payments' },
      { name: 'Plaid', description: 'Banking data' },
      { name: 'Square', description: 'POS payments' },
    ],
  },
]

export default function TechnologiesPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden pt-32 pb-20 lg:pt-44 lg:pb-28">
        <div className="pointer-events-none absolute inset-0">
          <div className="grid-pattern absolute inset-0" />
          <div className="absolute top-20 left-1/2 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-primary/15 blur-[160px]" />
          <div className="vignette absolute inset-0" />
        </div>
        <div className="relative mx-auto max-w-7xl px-6 text-center">
          <FadeIn>
            <span className="text-sm font-medium uppercase tracking-[0.2em] text-primary">Technologies</span>
            <h1 className="mt-4 text-4xl font-bold leading-[1.1] tracking-tight text-foreground md:text-5xl lg:text-6xl text-balance">
              We choose tech based on{' '}
              <span className="gradient-text">your business needs</span>
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
              We&apos;re not married to any single technology. We select the best tools for each project
              based on your requirements, timeline, and long-term goals.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Tech Categories */}
      <section className="relative pb-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="space-y-16">
            {categories.map((category, catIndex) => (
              <FadeIn key={category.title} delay={catIndex * 60}>
                <div>
                  <div className="mb-6">
                    <h2 className="text-2xl font-bold text-foreground">{category.title}</h2>
                    <p className="mt-1 text-muted-foreground">{category.description}</p>
                  </div>
                  <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                    {category.techs.map((tech) => (
                      <div
                        key={tech.name}
                        className="card-glow flex flex-col rounded-xl border border-border/50 bg-card p-4"
                      >
                        <span className="text-sm font-semibold text-foreground">{tech.name}</span>
                        <span className="mt-1 text-xs text-muted-foreground">{tech.description}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative py-24">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent" />
        </div>
        <div className="relative mx-auto max-w-3xl px-6 text-center">
          <FadeIn>
            <h2 className="text-3xl font-bold text-foreground md:text-4xl text-balance">
              Need a tech stack recommendation?
            </h2>
            <p className="mx-auto mt-4 max-w-xl leading-relaxed text-muted-foreground">
              We&apos;ll evaluate your requirements and recommend the technologies that best fit your goals and budget.
            </p>
            <Link
              href="/contact"
              className="group mt-8 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-primary to-accent/80 px-7 py-3.5 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/25 transition-all hover:shadow-xl hover:shadow-primary/30"
            >
              Talk to an Engineer <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </FadeIn>
        </div>
      </section>
    </>
  )
}
