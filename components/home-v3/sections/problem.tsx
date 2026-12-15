'use client'

/* ── The problem ──────────────────────────────────────────────────────────────
   The symptoms fall into a box as physical objects — a pile you can throw
   around. When the fixes come into view the switch flips to "Fixed" and the
   pile assembles itself into order: chaos → system, the whole pitch in one
   gesture. The pile is sticky on desktop so it stays in view while the copy
   scrolls past it. */

import * as React from 'react'
import { Check } from 'lucide-react'
import { cn } from '@/lib/utils'
import { PROBLEM } from '@/lib/home-v3'
import { Kicker, KineticHeading, Reveal, WRAP, ScrollTrigger } from '../core/ui'
import { initInput } from '../core/store'
import { PhysicsPile } from '../gl/physics-chips'

export function ProblemSection() {
  const [fixed, setFixed] = React.useState(false)
  const auto = React.useRef(false)
  const fixesRef = React.useRef<HTMLDivElement>(null)

  React.useEffect(() => {
    initInput()
    const el = fixesRef.current
    if (!el) return
    const st = ScrollTrigger.create({
      trigger: el,
      start: 'top 70%',
      once: true,
      onEnter: () => {
        if (auto.current) return
        auto.current = true
        setFixed(true)
      },
    })
    return () => st.kill()
  }, [])

  const toggle = () => {
    auto.current = true
    setFixed((f) => !f)
  }

  return (
    <section className="relative py-24 md:py-36" aria-labelledby="hx-problem-title">
      <div className={cn(WRAP, 'grid gap-12 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] lg:gap-16')}>
        {/* the pile */}
        <div className="lg:order-2">
          <div className="lg:sticky lg:top-[12vh]">
            <div className="relative rounded-[32px] border border-[var(--hx-line)] bg-[linear-gradient(180deg,rgb(251_250_248/0.5),rgb(251_250_248/0.9))]">
              <PhysicsPile items={PROBLEM.symptoms} fixed={fixed} className="h-[440px] rounded-[32px] md:h-[min(76vh,640px)]" />
              <div className="pointer-events-none absolute left-5 top-4 hx-label">
                {fixed ? 'state: organised' : 'state: drag & throw'}
              </div>
            </div>
          </div>
        </div>

        {/* the copy */}
        <div className="lg:order-1 lg:pb-[10vh]">
          <Kicker>The problem</Kicker>
          <div id="hx-problem-title">
            <KineticHeading text={PROBLEM.title} className="hx-h2 mt-6" />
          </div>
          <Reveal className="mt-8">
            <p className="hx-lead mb-0">{PROBLEM.lead}</p>
          </Reveal>

          <Reveal className="mt-16 md:mt-24">
            <p className="mb-0 max-w-xl text-[clamp(1.4rem,2.2vw,2rem)] font-medium leading-[1.2] tracking-[-0.02em]">
              {PROBLEM.close}
            </p>
          </Reveal>

          <div ref={fixesRef} className="mt-16 md:mt-24">
            <div className="flex flex-wrap items-center gap-5">
              <SwitchFix on={fixed} onToggle={toggle} />
              <p className="hx-label mb-0">What we put in its place</p>
            </div>

            <ol className="m-0 mt-8 grid list-none gap-px overflow-hidden rounded-[24px] border border-[var(--hx-line)] bg-[var(--hx-line)] p-0 sm:grid-cols-2">
              {PROBLEM.fixes.map((f, i) => (
                <li
                  key={f.title}
                  className={cn(
                    'relative bg-[var(--hx-paper)] p-6 transition-colors duration-700 md:p-7',
                    fixed && 'bg-[#FDFCFA]'
                  )}
                >
                  <div className="flex items-center justify-between">
                    <span className="hx-label">0{i + 1}</span>
                    <span
                      aria-hidden
                      className={cn(
                        'flex h-7 w-7 items-center justify-center rounded-full border transition-all duration-500',
                        fixed ? 'scale-100 border-transparent bg-[var(--hx-cyan)] text-[#16151A]' : 'scale-75 border-[var(--hx-line)] text-transparent'
                      )}
                      style={{ transitionDelay: fixed ? `${200 + i * 120}ms` : '0ms', transitionTimingFunction: 'cubic-bezier(.34,1.56,.64,1)' }}
                    >
                      <Check className="h-4 w-4" strokeWidth={2} />
                    </span>
                  </div>
                  <h3 className="hx-h3 mb-0 mt-6">{f.title}</h3>
                  <p className="mb-0 mt-3 text-[15px] leading-relaxed text-[var(--hx-ink-2)]">{f.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  )
}

/** "Broken → Fixed" switch: the knob squashes as it travels and overshoots home. */
function SwitchFix({ on, onToggle }: { on: boolean; onToggle: () => void }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      aria-label="Show the systems organised"
      onClick={onToggle}
      data-cursor="hide"
      className="group/sw flex items-center gap-3 rounded-full border border-[var(--hx-line)] bg-[var(--hx-paper)] py-1.5 pl-4 pr-1.5 text-[14px] font-medium"
    >
      <span className={cn('transition-colors duration-300', on ? 'text-[var(--hx-ink-3)] line-through' : 'text-[var(--hx-ink)]')}>Broken</span>
      <span
        className={cn(
          'relative h-8 w-14 rounded-full transition-colors duration-500',
          on ? 'bg-[#16151A]' : 'bg-[#E4E1DA]'
        )}
      >
        <span
          className={cn(
            'absolute top-1 left-1 h-6 w-6 rounded-full transition-[translate,width] duration-500 group-active/sw:w-8',
            on ? 'translate-x-6 hv-sphere group-active/sw:translate-x-4' : 'translate-x-0 bg-white shadow'
          )}
          style={{ transitionTimingFunction: 'cubic-bezier(.34,1.56,.64,1)' }}
        />
      </span>
      <span className={cn('pr-2 transition-colors duration-300', on ? 'text-[var(--hx-ink)]' : 'text-[var(--hx-ink-3)]')}>Fixed</span>
    </button>
  )
}
