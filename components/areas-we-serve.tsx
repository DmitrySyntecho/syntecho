import Link from 'next/link'
import { MapPin, ArrowRight } from 'lucide-react'
import { Reveal } from '@/components/redesign/motion'
import { SectionHead } from '@/components/redesign/kit/section-head'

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
    <section className="rd rd-white py-24 md:py-28">
      <div className="rd-container flex flex-col gap-12">
        <SectionHead kicker="Locations" title={title} lead={subtitle} />
        <Reveal from="up" stagger={0.05} className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {locations.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              data-reveal-item
              className="rd-card rd-card-light group flex items-center justify-between gap-3 px-5 py-4"
            >
              <span className="flex items-center gap-3">
                <span className="grid h-9 w-9 place-items-center rounded-[10px]" style={{ background: 'var(--rd-paper)', color: 'var(--rd-accent)' }}>
                  <MapPin className="h-4 w-4" />
                </span>
                <span className="text-[15px] font-medium transition-colors group-hover:text-[color:var(--rd-accent)]">{l.name}</span>
              </span>
              <ArrowRight className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-1" style={{ color: 'var(--rd-text-3)' }} />
            </Link>
          ))}
        </Reveal>
      </div>
    </section>
  )
}

const defaultLocations: AreaLocation[] = [
  { name: 'West Palm Beach', href: '/west-palm-beach' },
  { name: 'Orlando', href: '/orlando' },
  { name: 'Tampa', href: '/tampa' },
  { name: 'Raleigh', href: '/raleigh' },
  { name: 'Nashville', href: '/nashville' },
  { name: 'New York', href: '/new-york' },
]
