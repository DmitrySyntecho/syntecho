import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { Reveal } from '@/components/redesign/motion'
import { SectionHead } from '@/components/redesign/kit/section-head'
import { MenuIcon } from '@/components/redesign/mega-menu'

export interface RelatedItem {
  title: string
  description: string
  href: string
  icon?: React.ReactNode
}

interface RelatedServicesProps {
  items: RelatedItem[]
  title?: string
  subtitle?: string
}

export function RelatedServices({ items, title = 'Related Services', subtitle = 'Explore more services' }: RelatedServicesProps) {
  if (!items || items.length === 0) return null

  return (
    <section className="rd rd-paper py-24 md:py-28">
      <div className="rd-container flex flex-col gap-12">
        <SectionHead kicker="Related" title={title} lead={subtitle} />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item, i) => (
            <Reveal key={item.href} from={i % 3 === 0 ? 'left' : i % 3 === 2 ? 'right' : 'up'} delay={Math.floor(i / 3) * 0.1}>
              <Link href={item.href} className="rd-card rd-card-light group flex h-full items-start gap-5 p-6">
                <MenuIcon href={item.href} size={56} />
                <div className="flex flex-1 flex-col gap-2">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="rd-h3 transition-colors duration-500 group-hover:text-[color:var(--rd-accent)]">{item.title}</h3>
                    <ArrowUpRight className="h-5 w-5 flex-none transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" style={{ color: 'var(--rd-text-3)' }} />
                  </div>
                  <p className="rd-body" style={{ color: 'var(--rd-text-2)' }}>
                    {item.description}
                  </p>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
