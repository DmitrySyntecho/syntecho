'use client'

/* ── Closing CTA ──────────────────────────────────────────────────────────────
   A cloth banner you can push around (gl/cloth) and one action. There is a
   single way to send a brief on this page — the project-brief dialog
   (core/lead-modal) — so this button opens it rather than repeating a
   second, different form right above the footer. */

import * as React from 'react'
import dynamic from 'next/dynamic'
import Link from 'next/link'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { cn } from '@/lib/utils'
import { CTA } from '@/lib/home-v3'
import { Deferred } from '../core/deferred'
import { Kicker, KineticHeading, Button, Reveal, WRAP } from '../core/ui'

const ClothBanner = dynamic(() => import('../gl/cloth').then((m) => m.ClothBanner), { ssr: false })

export function ClosingSection() {
  return (
    <section className="hx-dark relative overflow-hidden py-24 md:py-36" aria-labelledby="closing-title">
      <div className={cn(WRAP, 'grid items-center gap-14 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-16')}>
        <Reveal className="relative aspect-[8/5.6] w-full">
          <Deferred className="absolute inset-0">
            <ClothBanner className="absolute inset-0" />
          </Deferred>
        </Reveal>
        <div>
          <Kicker>{CTA.kicker}</Kicker>
          <KineticHeading as="h2" text={CTA.title} className="hx-h2 mt-5" />
          <span id="closing-title" className="sr-only">
            {CTA.title}
          </span>
          <Reveal delay={150}>
            <p className="hx-lead mb-10 mt-6">{CTA.body}</p>
          </Reveal>
          <Reveal delay={250}>
            <div className="flex flex-wrap items-center gap-6">
              {/* opens the project-brief dialog; /contact is the no-JS fallback */}
              <Button href="/contact" variant="violet">
                Get the free assessment
                <ArrowRight className="h-[18px] w-[18px]" strokeWidth={1.5} />
              </Button>
              <Link href="/contact" className="group/l inline-flex items-center gap-1.5 text-[15px] text-white/70 transition-colors hover:text-white">
                Or book a 30-min call
                <ArrowUpRight
                  className="h-4 w-4 transition-transform duration-300 group-hover/l:-translate-y-0.5 group-hover/l:translate-x-0.5"
                  strokeWidth={1.5}
                />
              </Link>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
