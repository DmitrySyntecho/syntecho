import { FadeIn } from '@/components/fade-in'

const techCategories = [
  {
    title: 'Frontend',
    techs: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Vue.js'],
  },
  {
    title: 'Backend',
    techs: ['Node.js', 'Python', 'PHP', 'Go', '.NET'],
  },
  {
    title: 'Cloud & Infrastructure',
    techs: ['AWS', 'Azure', 'GCP', 'Cloudflare', 'Docker', 'Kubernetes'],
  },
  {
    title: 'Platforms & Integrations',
    techs: ['HubSpot', 'Salesforce', 'Stripe', 'QuickBooks', 'WordPress', 'Shopify'],
  },
]

export function TechSection() {
  return (
    <section className="relative py-24">
      <div className="mx-auto max-w-7xl px-6">
        <FadeIn>
          <div className="text-center">
            <span className="text-sm font-medium uppercase tracking-[0.2em] text-primary">Technologies</span>
            <h2 className="mt-4 text-3xl font-bold text-foreground md:text-4xl text-balance">
              We choose tech based on your business needs
            </h2>
          </div>
        </FadeIn>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {techCategories.map((category, index) => (
            <FadeIn key={category.title} delay={index * 80}>
              <div className="card-glow h-full rounded-2xl border border-border/50 bg-card p-6">
                <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-primary">
                  {category.title}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {category.techs.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-border/50 bg-secondary px-3 py-1.5 text-xs font-medium text-secondary-foreground transition-colors hover:border-primary/30 hover:text-primary"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  )
}
