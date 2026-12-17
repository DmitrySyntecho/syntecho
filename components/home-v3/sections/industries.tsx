'use client'

/* ── Industries ───────────────────────────────────────────────────────────────
   A list of industries on the left, a sticky WebGL stage on the right. Hover or
   focus a row and the stage moves to that industry's machine through the next
   of twelve transitions (its name is printed under the stage). When nobody is
   pointing at the list it advances on its own while the section is in view. */

import * as React from 'react'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { cn } from '@/lib/utils'
import { INDUSTRIES } from '@/lib/home-v3'
import { KineticHeading, Kicker, Reveal, WRAP } from '../core/ui'
import { env, initInput } from '../core/store'
import { TransitionStage } from '../gl/transition-stage'
import { Deferred } from '../core/deferred'
import { TRANSITIONS } from '../gl/transitions'

const IMAGES = INDUSTRIES.map((x) => x.image)

export function IndustriesSection() {
  const [active, setActive] = React.useState(0)
  const [fx, setFx] = React.useState(0)
  const [hovering, setHovering] = React.useState(false)
  const [visible, setVisible] = React.useState(false)
  const section = React.useRef<HTMLElement>(null)
  const fxCounter = React.useRef(-1)
  const [effect, setEffect] = React.useState(0)

  React.useEffect(() => {
    initInput()
    const el = section.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.25 })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  const activeRef = React.useRef(0)
  const go = React.useCallback((i: number) => {
    if (activeRef.current === i) return
    activeRef.current = i
    fxCounter.current = (fxCounter.current + 1) % TRANSITIONS.length
    setEffect(fxCounter.current)
    setActive(i)
  }, [])

  // auto-advance through the industries (and so through the transitions)
  React.useEffect(() => {
    if (hovering || !visible || env.reduced) return
    const id = window.setInterval(() => go((active + 1) % INDUSTRIES.length), 3500)
    return () => window.clearInterval(id)
  }, [active, go, hovering, visible])

  return (
    <section ref={section} className="relative py-28 md:py-40">
      <div className={WRAP}>
        <div className="flex flex-wrap items-end justify-between gap-8">
          <div>
            <Kicker>Industries</Kicker>
            <KineticHeading
              text={'Built for the way\nyour industry works'}
              className="hx-h2 mt-6"
              as="h2"
            />
          </div>
          <Reveal>
            <p className="hx-lead mb-0">Six kinds of business, six different machines. Each one starts from how your team already works.</p>
          </Reveal>
        </div>

        <div className="mt-16 grid gap-10 lg:mt-24 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
          {/* stage — on top on mobile, sticky on the right on desktop */}
          <div className="order-first lg:order-last">
            <div className="lg:sticky lg:top-24">
              <div className="relative overflow-hidden rounded-[22px] bg-[var(--hx-paper)]">
                <Deferred className="relative aspect-[4/3] w-full lg:aspect-[4/5]">
                  <TransitionStage
                    images={IMAGES}
                    index={active}
                    effect={effect}
                    onEffect={setFx}
                    className="absolute inset-0"
                  />
                </Deferred>
                {/* corner registration marks: the stage reads as an instrument */}
                <span aria-hidden className="pointer-events-none absolute left-4 top-4 h-3 w-3 border-l border-t border-[var(--hx-ink)]/30" />
                <span aria-hidden className="pointer-events-none absolute right-4 top-4 h-3 w-3 border-r border-t border-[var(--hx-ink)]/30" />
                <span aria-hidden className="pointer-events-none absolute bottom-4 left-4 h-3 w-3 border-b border-l border-[var(--hx-ink)]/30" />
                <span aria-hidden className="pointer-events-none absolute bottom-4 right-4 h-3 w-3 border-b border-r border-[var(--hx-ink)]/30" />
              </div>
              <div className="hx-label mt-4 flex items-center justify-between" aria-hidden>
                <span>
                  fx {String(fx + 1).padStart(2, '0')} — {TRANSITIONS[fx]}
                </span>
                <span className="tabular-nums">
                  {String(active + 1).padStart(2, '0')} / {String(INDUSTRIES.length).padStart(2, '0')}
                </span>
              </div>
              {/* progress hairline for the auto-advance */}
              <div aria-hidden className="mt-3 h-px w-full overflow-hidden bg-[var(--hx-line)]">
                <span
                  key={`${active}-${hovering}-${visible}`}
                  className="block h-full origin-left bg-[var(--hx-ink)]"
                  style={{
                    animation: !hovering && visible && !env.reduced ? 'hx-ind-progress 3.5s linear forwards' : 'none',
                    transform: 'scaleX(0)',
                  }}
                />
              </div>
            </div>
          </div>

          <ol
            className="m-0 list-none border-t border-[var(--hx-line)] p-0"
            onMouseEnter={() => setHovering(true)}
            onMouseLeave={() => setHovering(false)}
          >
            {INDUSTRIES.map((ind, i) => {
              const on = i === active
              return (
                <li key={ind.title} className="border-b border-[var(--hx-line)]">
                  <Link
                    href={ind.href}
                    onMouseEnter={() => go(i)}
                    onFocus={() => {
                      setHovering(true)
                      go(i)
                    }}
                    onBlur={() => setHovering(false)}
                    data-cursor="explore"
                    data-cursor-label="Explore"
                    className="group relative block overflow-hidden py-6 outline-none md:py-8"
                  >
                    {/* row fill wipes up from the bottom on hover */}
                    <span
                      aria-hidden
                      className="absolute inset-0 origin-bottom scale-y-0 bg-[var(--hx-ink)] transition-transform duration-[650ms] group-hover:scale-y-100 group-focus-visible:scale-y-100"
                      style={{ transitionTimingFunction: 'var(--hx-ease)' }}
                    />
                    <span className="relative flex items-start gap-5 px-1 transition-[padding] duration-500 group-hover:px-5 group-focus-visible:px-5" style={{ transitionTimingFunction: 'var(--hx-ease)' }}>
                      <span
                        className={cn(
                          'hx-label mt-3 w-8 shrink-0 transition-colors duration-300 group-hover:text-[var(--hx-paper)]/60 md:mt-5',
                          on && 'text-[var(--hx-violet)]'
                        )}
                      >
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span
                          className={cn(
                            'block text-[clamp(1.9rem,3.6vw,3.6rem)] font-medium leading-[0.98] tracking-[-0.035em] transition-[color,font-variation-settings] duration-500 group-hover:text-[var(--hx-paper)]',
                            on ? 'text-[var(--hx-ink)]' : 'text-[var(--hx-ink)]/40'
                          )}
                          style={{
                            fontVariationSettings: on ? "'wght' 620, 'wdth' 92, 'opsz' 96" : "'wght' 480, 'wdth' 84, 'opsz' 96",
                            transitionTimingFunction: 'var(--hx-ease)',
                          }}
                        >
                          {ind.title}
                        </span>
                        <span
                          className={cn(
                            'grid transition-[grid-template-rows,opacity] duration-500',
                            on ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                          )}
                          style={{ transitionTimingFunction: 'var(--hx-ease)' }}
                        >
                          <span className="overflow-hidden">
                            <span className="mt-3 block max-w-[34rem] text-[15px] leading-relaxed text-[var(--hx-ink-2)] transition-colors duration-300 group-hover:text-[var(--hx-paper)]/70">
                              {ind.body}
                            </span>
                          </span>
                        </span>
                      </span>
                      <span
                        aria-hidden
                        className="mt-2 flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[var(--hx-line)] text-[var(--hx-ink)] transition-all duration-500 group-hover:rotate-45 group-hover:border-transparent group-hover:bg-[var(--hx-cyan)] group-hover:text-[var(--hx-ink)] md:mt-4"
                        style={{ transitionTimingFunction: 'var(--hx-ease)' }}
                      >
                        <ArrowUpRight className="h-[18px] w-[18px]" strokeWidth={1.5} />
                      </span>
                    </span>
                  </Link>
                </li>
              )
            })}
          </ol>
        </div>
      </div>
      <style>{`@keyframes hx-ind-progress { from { transform: scaleX(0) } to { transform: scaleX(1) } }`}</style>
    </section>
  )
}
