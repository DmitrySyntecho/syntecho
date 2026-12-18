import Link from 'next/link'
import type { Metadata } from 'next'
import { ArrowRight } from 'lucide-react'
import { PageHero } from '@/components/redesign/kit/page-hero'
import { IconTile, CtaBand, CtaLink } from '@/components/redesign/kit/blocks'
import { Reveal } from '@/components/redesign/motion'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  openGraph: {
    title: 'Product Comparisons | Syntecho',
    description: 'Compare different software solutions and platforms to understand what is best for your business.',
    url: '/comparisons',
    siteName: 'Syntecho',
    type: 'website',
    images: ogImage('Product Comparisons | Syntecho', '/comparisons'),
  },
  alternates: {
    canonical: '/comparisons',
  },
  title: 'Product Comparisons | Syntecho',
  description: 'Compare different software solutions and platforms to understand what is best for your business.',
}

const comparisons = [
  {
    title: 'Odoo vs NetSuite',
    description: 'Compare open source Odoo ERP with NetSuite cloud ERP',
    href: '#',
  },
  {
    title: 'Custom Software vs SaaS',
    description: 'When should you build custom vs use off-the-shelf solutions',
    href: '#',
  },
  {
    title: 'AI Agents vs RPA',
    description: 'Compare AI agents with traditional robotic process automation',
    href: '#',
  },
]

export default function ComparisonsPage() {
  return (
    <main>
      <PageHero
        title="Product Comparisons"
        description="Compare different solutions to understand which is best for your business needs."
        scene="compare"
      />

      <section className="rd rd-white py-24 md:py-28">
        <div className="rd-container grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {comparisons.map((comp, i) => (
            <Reveal key={i} from={i % 3 === 0 ? 'left' : i % 3 === 2 ? 'right' : 'up'}>
              <div className="rd-card rd-card-light flex h-full flex-col gap-4 p-6">
                <IconTile size={56} title={comp.title} text={comp.description} />
                <h2 className="rd-h3">{comp.title}</h2>
                <p className="rd-body" style={{ color: 'var(--rd-text-2)' }}>{comp.description}</p>
                <Link href={comp.href} className="mt-auto inline-flex items-center gap-2 text-[15px] font-medium" style={{ color: 'var(--rd-accent)' }}>
                  Read Comparison <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <CtaBand
        title="Not sure which is right for you?"
        text="Our team can help you evaluate different approaches and recommend the best solution for your specific needs and constraints."
        action={<CtaLink href="/contact">Contact Us for a Consultation</CtaLink>}
      />
    </main>
  )
}
