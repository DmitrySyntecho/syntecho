'use client'

/* ── FAQ ──────────────────────────────────────────────────────────────────────
   A reaction–diffusion print on the paper behind, visible where the cursor's
   light falls. Accordion rows open on a spring (height measured from content),
   the plus turns into a minus on its own spring, answer lines rise through
   masks, and the open row gets a light sweep along its rule. One open at a time. */

import * as React from 'react'
import dynamic from 'next/dynamic'
import { cn } from '@/lib/utils'
import { FAQS } from '@/lib/home-v3'
import { env, initInput, Spring } from '../core/store'
import { Deferred } from '../core/deferred'
import { Kicker, KineticHeading, Reveal, WRAP, gsap } from '../core/ui'

const ReactionDiffusion = dynamic(() => import('../gl/reaction-diffusion').then((m) => m.ReactionDiffusion), { ssr: false })

function FaqItem({ q, a, open, onToggle, index }: { q: string; a: string; open: boolean; onToggle: () => void; index: number }) {
  const panel = React.useRef<HTMLDivElement>(null)
  const inner = React.useRef<HTMLDivElement>(null)
  const icon = React.useRef<HTMLSpanElement>(null)
  const sweep = React.useRef<HTMLSpanElement>(null)
  const springs = React.useRef<{ h: Spring; r: Spring } | null>(null)
  const id = `faq-${index}`
  const sentences = React.useMemo(() => a.match(/[^.!?]+[.!?]+(\s|$)/g) ?? [a], [a])

  React.useEffect(() => {
    initInput()
    const p = panel.current
    const c = inner.current
    const ic = icon.current
    if (!p || !c || !ic) return
    if (!springs.current) springs.current = { h: new Spring(0.09, 0.74), r: new Spring(0.12, 0.66) }
    const { h, r } = springs.current
    const target = open ? c.scrollHeight : 0
    h.target = target
    r.target = open ? 1 : 0

    if (env.reduced) {
      p.style.height = open ? 'auto' : '0px'
      ic.style.setProperty('--r', String(r.target))
      return
    }

    if (open) {
      gsap.fromTo(
        c.querySelectorAll('.faq-line > span'),
        { yPercent: 105, opacity: 0 },
        { yPercent: 0, opacity: 1, duration: 0.9, ease: 'expo.out', stagger: 0.06, delay: 0.08 }
      )
      if (sweep.current) gsap.fromTo(sweep.current, { scaleX: 0, opacity: 1 }, { scaleX: 1, duration: 1.1, ease: 'expo.out' })
    } else if (sweep.current) gsap.to(sweep.current, { opacity: 0, duration: 0.4 })

    const tick = () => {
      const hv = h.step()
      const rv = r.step()
      p.style.height = `${Math.max(hv, 0)}px`
      ic.style.setProperty('--r', rv.toFixed(4))
      if (Math.abs(h.v) < 0.05 && Math.abs(hv - target) < 0.5 && Math.abs(r.v) < 0.001) {
        p.style.height = open ? 'auto' : '0px'
        h.x = target
        gsap.ticker.remove(tick)
      }
    }
    // spring from the current rendered height
    h.x = p.getBoundingClientRect().height
    gsap.ticker.add(tick)
    return () => gsap.ticker.remove(tick)
  }, [open])

  return (
    <li className="relative border-t border-[var(--hx-line)] last:border-b">
      <span
        ref={sweep}
        aria-hidden
        className="pointer-events-none absolute -top-px left-0 h-[2px] w-full origin-left scale-x-0 bg-gradient-to-r from-[var(--hx-violet)] via-[var(--hx-cyan)] to-transparent"
      />
      <h3 className="mb-0">
        <button
          type="button"
          aria-expanded={open}
          aria-controls={`${id}-panel`}
          id={`${id}-btn`}
          onClick={onToggle}
          data-cursor="explore"
          data-cursor-label={open ? 'Close' : 'Open'}
          className="group/faq flex w-full items-center gap-6 py-7 text-left md:py-9"
        >
          <span className="hx-label w-8 shrink-0">0{index + 1}</span>
          <span
            className={cn(
              'flex-1 text-[clamp(1.25rem,2.2vw,2rem)] font-medium leading-[1.15] tracking-[-0.02em] transition-[translate,color] duration-500 group-hover/faq:translate-x-2',
              open ? 'text-[var(--hx-violet)]' : 'text-[var(--hx-ink)]'
            )}
            style={{ transitionTimingFunction: 'var(--hx-ease)' }}
          >
            {q}
          </span>
          <span
            ref={icon}
            aria-hidden
            className={cn(
              'relative grid h-12 w-12 shrink-0 place-items-center rounded-full border transition-colors duration-500',
              open ? 'border-[var(--hx-violet)] bg-[var(--hx-violet)] text-white' : 'border-[var(--hx-line)] text-[var(--hx-ink)] group-hover/faq:border-[var(--hx-ink)]'
            )}
            style={{ ['--r' as string]: 0 }}
          >
            <span className="absolute h-[1.5px] w-4 bg-current" style={{ transform: 'rotate(calc(var(--r) * 180deg))' }} />
            <span
              className="absolute h-4 w-[1.5px] bg-current"
              style={{ transform: 'rotate(calc(var(--r) * 90deg)) scaleY(calc(1 - var(--r)))' }}
            />
          </span>
        </button>
      </h3>
      <div
        ref={panel}
        id={`${id}-panel`}
        role="region"
        aria-labelledby={`${id}-btn`}
        className="overflow-hidden"
        style={{ height: 0 }}
      >
        <div ref={inner} className="pb-9 pl-14 pr-16 md:pl-14">
          <p className="mb-0 max-w-[48rem] text-[17px] leading-relaxed text-[var(--hx-ink-2)]">
            {sentences.map((s, i) => (
              <span key={i} className="faq-line inline-block overflow-hidden align-top">
                <span className="inline-block">{s}</span>
              </span>
            ))}
          </p>
        </div>
      </div>
    </li>
  )
}

export function FaqSection() {
  const [open, setOpen] = React.useState<number | null>(0)
  return (
    <section className="relative isolate overflow-hidden bg-[var(--hx-paper)] py-28 md:py-40" aria-labelledby="faq-title">
      <Deferred className="pointer-events-none absolute inset-0 -z-10">
        <ReactionDiffusion className="pointer-events-none absolute inset-0" />
      </Deferred>
      <div className={cn(WRAP, 'grid gap-14 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20')}>
        <div className="lg:sticky lg:top-32 lg:self-start">
          <Kicker>Answers</Kicker>
          <KineticHeading text={'Questions we\nhear every week'} className="hx-h2 mt-5" />
          <Reveal delay={200}>
            <p className="hx-lead mt-6">Move the light across the page — the pattern underneath grows wherever you go.</p>
          </Reveal>
          <span id="faq-title" className="sr-only">
            Frequently asked questions
          </span>
        </div>
        <ul className="m-0 list-none p-0">
          {FAQS.map((f, i) => (
            <FaqItem key={f.q} q={f.q} a={f.a} index={i} open={open === i} onToggle={() => setOpen((o) => (o === i ? null : i))} />
          ))}
        </ul>
      </div>
    </section>
  )
}
