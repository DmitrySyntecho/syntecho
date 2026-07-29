import Link from 'next/link'
import type { LucideIcon } from 'lucide-react'
import { ChevronRight } from 'lucide-react'
import { FadeIn } from '@/components/fade-in'

export interface CityHubServiceCard {
  title: string
  description: string
  href?: string
  icon: LucideIcon
}

export interface CityHubServicesProps {
  title: string
  description: string
  services: CityHubServiceCard[]
}

export function CityHubServices({ title, description, services }: CityHubServicesProps) {
  return (
    <section className="border-t border-border/30 py-20">
      <div className="mx-auto max-w-7xl px-6">
        <FadeIn>
          <span className="text-sm font-medium uppercase tracking-[0.2em] text-primary">Services</span>
          <h2 className="mt-4 text-3xl font-bold text-foreground text-balance">{title}</h2>
          <p className="mt-3 text-lg text-muted-foreground">{description}</p>
        </FadeIn>

        <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => {
            const Icon = service.icon
            const cardClassName = service.href
              ? 'group relative flex h-full flex-col rounded-xl border border-border/50 bg-background/50 p-6 transition-all hover:border-primary/50 hover:bg-primary/5'
              : 'flex h-full flex-col rounded-xl border border-border/50 bg-background/50 p-6'

            return (
              <FadeIn key={service.title} delay={index * 40}>
                <div className={cardClassName}>
                  {service.href ? (
                    <Link
                      href={service.href}
                      aria-label={service.title}
                      className="absolute inset-0 z-10 rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
                    />
                  ) : null}
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                    <Icon className="h-5 w-5 text-primary" />
                  </div>
                  <h3 className="mt-4 font-bold text-foreground transition-colors group-hover:text-primary">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {service.description}
                  </p>
                  {service.href ? (
                    <div className="mt-auto pt-4 text-sm font-semibold text-primary">
                      <span className="inline-flex items-center">
                        Learn more
                        <ChevronRight className="ml-1 h-4 w-4" />
                      </span>
                    </div>
                  ) : null}
                </div>
              </FadeIn>
            )
          })}
        </div>
      </div>
    </section>
  )
}
