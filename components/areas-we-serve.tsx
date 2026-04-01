import Link from 'next/link'
import { MapPin, ArrowRight } from 'lucide-react'
import { FadeIn } from '@/components/fade-in'

export interface AreaLocation {
  name: string
  href: string
}

interface AreasWeServeProps {
  locations?: AreaLocation[]
  title?: string
  subtitle?: string
}

export function AreasWeServe({
  locations = defaultLocations,
  title = 'Areas We Serve',
  subtitle = 'We provide software development services nationwide',
}: AreasWeServeProps) {
  return (
    <section className="py-20 border-t border-border/30">
      <div className="mx-auto max-w-7xl px-6">
        <FadeIn>
          <span className="text-sm font-medium uppercase tracking-[0.2em] text-primary">
            Locations
          </span>
          <h2 className="mt-4 text-3xl font-bold text-foreground text-balance">
            {title}
          </h2>
          {subtitle && (
            <p className="mt-2 text-lg text-muted-foreground">{subtitle}</p>
          )}
        </FadeIn>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {locations.map((location) => (
            <FadeIn key={location.href} delay={0.05}>
              <Link
                href={location.href}
                className="group flex items-center justify-between rounded-xl border border-border/50 bg-background/50 p-5 transition-all hover:border-primary/50 hover:bg-primary/5"
              >
                <div className="flex items-center gap-3">
                  <MapPin className="h-5 w-5 text-primary shrink-0" />
                  <span className="font-medium text-foreground group-hover:text-primary transition-colors">
                    {location.name}
                  </span>
                </div>
                <ArrowRight className="h-4 w-4 text-muted-foreground group-hover:text-primary transition-all group-hover:translate-x-1 shrink-0" />
              </Link>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  )
}

const defaultLocations: AreaLocation[] = [
  { name: 'West Palm Beach', href: '/locations/west-palm-beach' },
  { name: 'Chicago', href: '/locations/chicago' },
  { name: 'New York', href: '/locations/new-york' },
  { name: 'Dallas', href: '/locations/dallas' },
  { name: 'Houston', href: '/locations/houston' },
  { name: 'Los Angeles', href: '/locations/los-angeles' },
  { name: 'San Francisco', href: '/locations/san-francisco' },
  { name: 'Denver', href: '/locations/denver' },
  { name: 'Austin', href: '/locations/austin' },
  { name: 'Seattle', href: '/locations/seattle' },
]
