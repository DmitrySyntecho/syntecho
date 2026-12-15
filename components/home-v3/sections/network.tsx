'use client'

/* ── How it connects ──────────────────────────────────────────────────────────
   The systems map. Each tab is a real flow we build; the canvas plays it as a
   packet through the nodes and the step list below is the readable version
   (and the accessible one — the canvas is aria-hidden). */

import * as React from 'react'
import { cn } from '@/lib/utils'
import { NET_NODES, NET_SCENARIOS } from '@/lib/home-v3'
import { Kicker, KineticHeading, Reveal, ScrambleText, WRAP, gsap } from '../core/ui'
import { Spring } from '../core/store'
import { NetworkCanvas } from '../gl/network'

const LABEL = new Map(NET_NODES.map((n) => [n.id, n.label]))

export function NetworkSection() {
  const [active, setActive] = React.useState(0)
  const [step, setStep] = React.useState(0)
  const [touched, setTouched] = React.useState(false)
  const [run, setRun] = React.useState(0)
  const scenario = NET_SCENARIOS[active]

  // auto-cycle until the visitor takes over
  React.useEffect(() => {
    if (touched) return
    const id = window.setTimeout(() => setActive((a) => (a + 1) % NET_SCENARIOS.length), 7200)
    return () => window.clearTimeout(id)
  }, [active, touched])

  React.useEffect(() => setStep(0), [active])

  const select = (i: number) => {
    setTouched(true)
    setActive(i)
    setRun((r) => r + 1)
  }

  /* sliding pill indicator, sprung */
  const tabsRef = React.useRef<HTMLDivElement>(null)
  const pill = React.useRef<HTMLSpanElement>(null)
  React.useEffect(() => {
    const list = tabsRef.current
    const el = pill.current
    if (!list || !el) return
    const sx = new Spring(0.16, 0.68)
    const sw = new Spring(0.16, 0.68)
    let first = true
    const tick = () => {
      const btn = list.querySelector<HTMLElement>('[aria-selected="true"]')
      if (!btn) return
      sx.target = btn.offsetLeft
      sw.target = btn.offsetWidth
      if (first) {
        sx.x = sx.target
        sw.x = sw.target
        first = false
      }
      const x = sx.step()
      const w = sw.step()
      // squash while travelling: the pill stretches with its own speed
      const stretch = Math.min(Math.abs(sx.v) * 0.004, 0.18)
      el.style.transform = `translateX(${x}px) scaleY(${1 - stretch})`
      el.style.width = `${w}px`
    }
    gsap.ticker.add(tick)
    return () => gsap.ticker.remove(tick)
  }, [])

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return
    e.preventDefault()
    const n = NET_SCENARIOS.length
    const next = (active + (e.key === 'ArrowRight' ? 1 : n - 1)) % n
    select(next)
    tabsRef.current?.querySelectorAll<HTMLElement>('[role="tab"]')[next]?.focus()
  }

  return (
    <section className="hx-dark relative overflow-hidden py-24 md:py-36" aria-labelledby="hx-network-title">
      <div className={WRAP}>
        <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <Kicker>How it connects</Kicker>
            <div id="hx-network-title">
              <KineticHeading text={'Your tools, wired into\none system'} className="hx-h2 mt-6" />
            </div>
          </div>
          <Reveal>
            <p className="hx-lead mb-0 lg:max-w-sm">
              Pick a flow. Watch the work move through the stack — then grab a node and throw it.
            </p>
          </Reveal>
        </div>

        <div
          ref={tabsRef}
          role="tablist"
          aria-label="Automation scenarios"
          onKeyDown={onKey}
          className="hx-noscroll relative mt-12 flex w-full gap-1 overflow-x-auto rounded-full border border-[var(--hx-line)] p-1 md:w-max"
        >
          <span
            ref={pill}
            aria-hidden
            className="absolute left-0 top-1 h-[calc(100%-0.5rem)] origin-center rounded-full bg-[#F3F1EC]"
          />
          {NET_SCENARIOS.map((s, i) => (
            <button
              key={s.key}
              role="tab"
              type="button"
              id={`hx-tab-${s.key}`}
              aria-selected={i === active}
              aria-controls="hx-net-panel"
              tabIndex={i === active ? 0 : -1}
              onClick={() => select(i)}
              className={cn(
                'relative z-10 shrink-0 rounded-full px-5 py-2.5 text-[14px] font-medium transition-colors duration-300',
                i === active ? 'text-[#16151A]' : 'text-[var(--hx-ink-2)] hover:text-[var(--hx-ink)]'
              )}
            >
              {s.label}
            </button>
          ))}
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-[minmax(0,1fr)_22rem]">
          <div className="relative overflow-hidden rounded-[28px] border border-[var(--hx-line)] bg-[radial-gradient(120%_90%_at_50%_0%,#1A1820_0%,#0F0E12_70%)]">
            <NetworkCanvas
              path={scenario.path}
              playKey={`${scenario.key}-${run}`}
              onStep={setStep}
              onInteract={() => setTouched(true)}
              className="aspect-[4/5] w-full sm:aspect-[16/10]"
            />
            <div className="pointer-events-none absolute bottom-4 left-5 flex flex-wrap gap-x-4 gap-y-1 hx-label">
              <Legend color="border border-[#F3F1EC]/60" label="Source" />
              <Legend color="bg-[#9A98A0]" label="Core system" />
              <Legend color="bg-[#14C8CC]" label="AI agent" />
              <Legend color="bg-[#8B5CF6]" label="Output" />
            </div>
          </div>

          <div
            id="hx-net-panel"
            role="tabpanel"
            aria-labelledby={`hx-tab-${scenario.key}`}
            className="flex flex-col rounded-[28px] border border-[var(--hx-line)] p-6 md:p-7"
          >
            <div className="flex items-baseline gap-3">
              <span className="text-[clamp(3rem,5vw,4.5rem)] font-medium leading-none tracking-[-0.04em] text-[#14C8CC]" style={{ fontVariationSettings: "'wdth' 80, 'opsz' 96" }}>
                <ScrambleText key={scenario.key} text={scenario.metric.value} trigger="mount" />
              </span>
              <span className="hx-label">{scenario.metric.label}</span>
            </div>
            <p key={scenario.key} className="mb-0 mt-5 text-[15px] leading-relaxed text-[var(--hx-ink-2)] animate-in fade-in slide-in-from-bottom-2 duration-500">
              {scenario.body}
            </p>
            <ol className="m-0 mt-6 list-none space-y-0 border-t border-[var(--hx-line)] p-0" aria-label={`${scenario.label} steps`}>
              {scenario.path.map((id, i) => {
                const done = i < step
                const now = i === step
                return (
                  <li
                    key={`${scenario.key}-${i}`}
                    aria-current={now ? 'step' : undefined}
                    className={cn(
                      'flex items-center gap-3 border-b border-[var(--hx-line)] py-2.5 text-[14px] transition-[color,opacity,padding] duration-500',
                      now ? 'pl-2 text-[var(--hx-ink)]' : done ? 'text-[var(--hx-ink-2)]' : 'text-[var(--hx-ink-3)] opacity-70'
                    )}
                    style={{ transitionTimingFunction: 'var(--hx-ease)' }}
                  >
                    <span className="hx-label w-6 tabular-nums">{String(i + 1).padStart(2, '0')}</span>
                    <span
                      aria-hidden
                      className={cn(
                        'h-2 w-2 shrink-0 rounded-full transition-all duration-500',
                        now ? 'hv-sphere scale-150' : done ? 'bg-[#14C8CC]/60' : 'bg-[var(--hx-line)]'
                      )}
                    />
                    {LABEL.get(id) ?? id}
                  </li>
                )
              })}
            </ol>
          </div>
        </div>
      </div>
    </section>
  )
}

function Legend({ color, label }: { color: string; label: string }) {
  return (
    <span className="flex items-center gap-1.5">
      <span className={cn('h-2 w-2 rounded-full', color)} />
      {label}
    </span>
  )
}
