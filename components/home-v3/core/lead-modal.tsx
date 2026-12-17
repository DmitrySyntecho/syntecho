'use client'

/* ── Lead modal ───────────────────────────────────────────────────────────────
   One project-brief dialog for every "start a project" action on the page.

   - Opens out of the button that was pressed: the panel's clip-path starts
     as that button's exact rectangle and grows into the dialog, so the
     button visibly becomes the form. It closes back into the same spot.
   - Phones get a bottom sheet you can drag down to dismiss.
   - Three short steps (what, when/how big, who) instead of one long form;
     answers are chips, so most of it is two taps. The step content slides
     and the panel height eases to fit.
   - Floating labels, live validation with a shake, a loading state on the
     submit button, and a success state with a burst of the page's spheres.
   - Real dialog semantics: focus is trapped and restored, Esc closes, the
     page underneath can't scroll.

   Any `.hx-btn` linking to /contact inside the homepage opens it (the
   /contact page stays the fallback with JS off). Others can call
   useLeadModal().open(triggerElement). */

import * as React from 'react'
import { createPortal } from 'react-dom'
import { ArrowLeft, ArrowRight, Check, X } from 'lucide-react'
import { getCtmEmbedUrl, prepareCtmAttribution } from '@/lib/ctm-client'
import { formatUsPhone } from '@/lib/format'
import { cn } from '@/lib/utils'
import { gsap } from './ui'
import { env } from './store'

const NEEDS = ['Custom software', 'AI automation', 'Integrations', 'ERP / Odoo', 'Dashboards', 'Mobile app', 'Not sure yet']
const TIMELINES = ['As soon as possible', '1–3 months', '3–6 months', 'Just exploring']
const BUDGETS = ['Under $25k', '$25k–$75k', '$75k+', 'Not sure']
const STEPS = ['What should we build?', 'When, and how big?', 'Where do we reach you?'] as const

type Contact = { name: string; email: string; phone: string; company: string; details: string }
type ContactField = keyof Contact
const EMPTY: Contact = { name: '', email: '', phone: '', company: '', details: '' }

const CHECK: Partial<Record<ContactField, (v: string) => string>> = {
  name: (v) => (v.trim().length > 1 ? '' : 'How should we address you?'),
  email: (v) => (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) ? '' : 'That email doesn’t look right.'),
  phone: (v) => (v.replace(/\D/g, '').length >= 10 ? '' : 'We need 10 digits to call you back.'),
}

type Ctx = { open: (from?: HTMLElement | null) => void }
const LeadCtx = React.createContext<Ctx>({ open: () => {} })
export const useLeadModal = () => React.useContext(LeadCtx)

export function LeadModalProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setOpen] = React.useState(false)
  const origin = React.useRef<HTMLElement | null>(null)

  const open = React.useCallback((from?: HTMLElement | null) => {
    origin.current = from ?? (document.activeElement as HTMLElement | null)
    setOpen(true)
  }, [])

  // Intercept "start a project" buttons. Window capture runs before the page
  // transition's document listener, so these never trigger a navigation.
  React.useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
      const a = (e.target as HTMLElement | null)?.closest<HTMLAnchorElement>('.hx a.hx-btn[href="/contact"]')
      if (!a) return
      e.preventDefault()
      e.stopPropagation()
      open(a)
    }
    window.addEventListener('click', onClick, true)
    return () => window.removeEventListener('click', onClick, true)
  }, [open])

  return (
    <LeadCtx.Provider value={{ open }}>
      {children}
      {isOpen && <LeadModal origin={origin} onClosed={() => setOpen(false)} />}
    </LeadCtx.Provider>
  )
}

/* ── The dialog ─────────────────────────────────────────────────────────── */

function LeadModal({ origin, onClosed }: { origin: React.MutableRefObject<HTMLElement | null>; onClosed: () => void }) {
  const root = React.useRef<HTMLDivElement>(null)
  const panel = React.useRef<HTMLDivElement>(null)
  const body = React.useRef<HTMLDivElement>(null)
  const backdrop = React.useRef<HTMLDivElement>(null)
  const closing = React.useRef(false)
  const startedAt = React.useRef(0)
  const honeypot = React.useRef<HTMLInputElement>(null)

  const [step, setStep] = React.useState(0)
  const [dir, setDir] = React.useState(1)
  const [needs, setNeeds] = React.useState<string[]>([])
  const [timeline, setTimeline] = React.useState('')
  const [budget, setBudget] = React.useState('')
  const [contact, setContact] = React.useState<Contact>(EMPTY)
  const [errors, setErrors] = React.useState<Partial<Record<ContactField, string>>>({})
  const [stepError, setStepError] = React.useState('')
  const [status, setStatus] = React.useState<'idle' | 'sending' | 'sent' | 'error'>('idle')
  const [serverError, setServerError] = React.useState('')
  const [host, setHost] = React.useState<HTMLElement | null>(null)
  const sheet = typeof window !== 'undefined' && window.innerWidth < 640

  // render inside the homepage wrapper so the dialog inherits its fonts and tokens
  React.useLayoutEffect(() => setHost(document.querySelector<HTMLElement>('.hx') ?? document.body), [])

  /* FLIP: the transform + colour that lays the panel exactly over the
     trigger button, so the button can grow into the dialog and back */
  const fromTrigger = React.useCallback((): gsap.TweenVars => {
    const el = panel.current
    const p = el?.getBoundingClientRect()
    const o = origin.current?.isConnected ? origin.current.getBoundingClientRect() : null
    if (!el || !p || !o || !o.width) return { scale: 0.92, opacity: 0 }
    const sx = o.width / p.width
    const sy = o.height / p.height
    return {
      x: o.left + o.width / 2 - (p.left + p.width / 2),
      y: o.top + o.height / 2 - (p.top + p.height / 2),
      scaleX: sx,
      scaleY: sy,
      // keep the pill's round ends while the box is squashed
      borderRadius: `${o.height / 2 / sx}px / ${o.height / 2 / sy}px`,
      backgroundColor: getComputedStyle(origin.current!).backgroundColor,
      opacity: 1,
    }
  }, [origin])

  /* open */
  React.useLayoutEffect(() => {
    const el = panel.current
    if (!el) return
    window.dispatchEvent(new CustomEvent('hx:scroll-lock', { detail: true }))
    document.documentElement.style.overflow = 'hidden'
    if (env.reduced) return
    const items = el.querySelectorAll('[data-rise]')
    const radius = getComputedStyle(el).borderRadius
    const paper = getComputedStyle(el).backgroundColor
    const tl = gsap.timeline()
    tl.fromTo(backdrop.current, { opacity: 0 }, { opacity: 1, duration: 0.5, ease: 'power2.out' }, 0)
    tl.fromTo(
      el,
      fromTrigger(),
      { x: 0, y: 0, scaleX: 1, scaleY: 1, opacity: 1, borderRadius: radius, backgroundColor: paper, duration: 0.8, ease: 'expo.inOut', clearProps: 'transform,borderRadius,backgroundColor' },
      0
    )
    tl.fromTo(items, { yPercent: 60, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.8, ease: 'expo.out', stagger: 0.04 }, 0.42)
    return () => void tl.kill()
  }, [host, fromTrigger])

  /* close (animated back into the trigger) */
  const close = React.useCallback(() => {
    if (closing.current) return
    closing.current = true
    const done = () => {
      document.documentElement.style.overflow = ''
      window.dispatchEvent(new CustomEvent('hx:scroll-lock', { detail: false }))
      origin.current?.focus?.({ preventScroll: true })
      onClosed()
    }
    if (env.reduced || !panel.current) return done()
    const tl = gsap.timeline({ onComplete: done })
    tl.to(panel.current.querySelectorAll('[data-rise], [data-step]'), { opacity: 0, duration: 0.2 }, 0)
    tl.to(panel.current, { ...fromTrigger(), duration: 0.7, ease: 'expo.inOut' }, 0.08)
    tl.to(backdrop.current, { opacity: 0, duration: 0.5 }, 0.2)
  }, [onClosed, origin, fromTrigger])

  /* Esc + focus trap; focus the first control of each step */
  React.useEffect(() => {
    const el = root.current
    if (!el) return
    el.querySelector<HTMLElement>('[data-autofocus]')?.focus({ preventScroll: true })
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') return close()
      if (e.key !== 'Tab') return
      const f = Array.from(el.querySelectorAll<HTMLElement>('button:not([disabled]),input:not([tabindex="-1"]),textarea')).filter(
        (n) => n.offsetParent && n.tabIndex !== -1
      )
      if (!f.length) return
      const a = f[0]
      const z = f[f.length - 1]
      if (e.shiftKey && document.activeElement === a) {
        e.preventDefault()
        z.focus()
      } else if (!e.shiftKey && document.activeElement === z) {
        e.preventDefault()
        a.focus()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [close, host, step, status])

  /* step change: slide content in, ease the height */
  const prevH = React.useRef(0)
  React.useLayoutEffect(() => {
    const b = body.current
    if (!b) return
    const h = b.offsetHeight
    if (prevH.current && !env.reduced) {
      gsap.fromTo(b, { height: prevH.current }, { height: h, duration: 0.55, ease: 'expo.out', clearProps: 'height' })
      gsap.fromTo(
        b.firstElementChild,
        { x: 40 * dir, opacity: 0, filter: 'blur(4px)' },
        { x: 0, opacity: 1, filter: 'blur(0px)', duration: 0.6, ease: 'expo.out', clearProps: 'filter,transform' }
      )
    }
    prevH.current = h
  }, [step, status, dir, host])

  /* phones: drag the sheet down to dismiss */
  const drag = React.useRef<{ y: number; t: number } | null>(null)
  const onDragStart = (e: React.PointerEvent) => {
    if (!sheet || (e.target as HTMLElement).closest('button')) return
    drag.current = { y: e.clientY, t: performance.now() }
    ;(e.currentTarget as HTMLElement).setPointerCapture(e.pointerId)
  }
  const onDragMove = (e: React.PointerEvent) => {
    if (!drag.current || !panel.current) return
    panel.current.style.transform = `translateY(${Math.max(0, e.clientY - drag.current.y)}px)`
  }
  const onDragEnd = (e: React.PointerEvent) => {
    if (!drag.current || !panel.current) return
    const dy = Math.max(0, e.clientY - drag.current.y)
    const v = dy / Math.max(1, performance.now() - drag.current.t)
    drag.current = null
    if (dy > 140 || v > 0.6) gsap.to(panel.current, { y: '100%', duration: 0.35, ease: 'power2.in', onComplete: close })
    else gsap.to(panel.current, { y: 0, duration: 0.5, ease: 'expo.out', clearProps: 'transform' })
  }

  /* navigation */
  const shake = () => {
    if (env.reduced || !panel.current) return
    gsap.fromTo(panel.current.querySelector('[data-step]'), { x: -10 }, { x: 0, duration: 0.6, ease: 'elastic.out(1, 0.3)', clearProps: 'transform' })
  }
  const go = (to: number) => {
    setDir(to > step ? 1 : -1)
    setStepError('')
    setStep(to)
  }
  const next = () => {
    if (!startedAt.current) startedAt.current = Date.now()
    if (step === 0 && !needs.length) {
      setStepError('Pick at least one — “Not sure yet” is fine.')
      return shake()
    }
    if (step === 1 && !timeline) {
      setStepError('A rough timeline helps us plan the first call.')
      return shake()
    }
    if (step < 2) return go(step + 1)
    void submit()
  }

  const setField = (f: ContactField) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    if (!startedAt.current) startedAt.current = Date.now()
    const v = f === 'phone' ? formatUsPhone(e.target.value) : e.target.value
    setContact((c) => ({ ...c, [f]: v }))
    if (errors[f]) setErrors((x) => ({ ...x, [f]: CHECK[f]?.(v) ?? '' }))
  }
  const blurField = (f: ContactField) => () => setErrors((x) => ({ ...x, [f]: CHECK[f]?.(contact[f]) ?? '' }))

  async function submit() {
    const found = Object.fromEntries((Object.keys(CHECK) as ContactField[]).map((f) => [f, CHECK[f]!(contact[f])]))
    setErrors(found)
    if (Object.values(found).some(Boolean)) return shake()

    setStatus('sending')
    setServerError('')
    const message = [
      `Needs: ${needs.join(', ')}`,
      `Timeline: ${timeline}`,
      budget && `Budget: ${budget}`,
      contact.details.trim() && `\n${contact.details.trim()}`,
    ]
      .filter(Boolean)
      .join('\n')
    const visitorSid = await prepareCtmAttribution()
    const payload = {
      name: contact.name.trim(),
      email: contact.email.trim(),
      phone: contact.phone,
      company: contact.company.trim(),
      message,
      honeypot: honeypot.current?.value ?? '',
      submittedAt: startedAt.current || Date.now(),
      ctm: {
        caller_name: contact.name.trim(),
        phone_number: contact.phone,
        email: contact.email.trim(),
        message,
        custom: { company: contact.company.trim(), source: 'home-lead-modal' },
        visitor_sid: visitorSid,
        embed_url: getCtmEmbedUrl(),
      },
    }
    try {
      const res = await fetch('/api/contact', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) })
      const data = await res.json().catch(() => ({}))
      if (!res.ok) {
        setServerError(data.error ?? 'Something went wrong. Please try again.')
        setStatus('error')
        return
      }
      setDir(1)
      setStatus('sent')
    } catch {
      setServerError('Network error — check your connection and try again.')
      setStatus('error')
    }
  }

  /* success burst: the page's cyan spheres, thrown up and falling away */
  const burst = React.useRef<HTMLDivElement>(null)
  React.useEffect(() => {
    if (status !== 'sent' || env.reduced || !burst.current) return
    Array.from(burst.current.children).forEach((d) => {
      const a = Math.random() * Math.PI * 2
      const v = 120 + Math.random() * 180
      gsap.set(d, { scale: 0.4 + Math.random() * 0.8, opacity: 1 })
      gsap.fromTo(d, { x: 0 }, { x: Math.cos(a) * v, duration: 1.4, ease: 'power2.out' })
      gsap.fromTo(d, { y: 0 }, { keyframes: [{ y: Math.sin(a) * v - 80, duration: 0.5, ease: 'power2.out' }, { y: 260, duration: 0.9, ease: 'power2.in' }] })
      gsap.to(d, { opacity: 0, duration: 0.4, delay: 1.05 })
    })
  }, [status])

  if (!host) return null
  const sending = status === 'sending'
  const label = step < 2 ? 'Continue' : status === 'error' ? 'Try again' : 'Send brief'

  return createPortal(
    <div ref={root} className="fixed inset-0 z-[92] flex items-end justify-center sm:items-center sm:p-6" role="presentation">
      <div ref={backdrop} className="absolute inset-0 bg-[#0F0E12]/45 backdrop-blur-[6px]" onClick={close} aria-hidden />
      <div
        ref={panel}
        role="dialog"
        aria-modal="true"
        aria-labelledby="lead-title"
        data-lenis-prevent
        className="relative flex max-h-[92svh] w-full flex-col overflow-hidden rounded-t-[28px] bg-[var(--hx-paper)] text-[var(--hx-ink)] shadow-[0_40px_120px_-30px_rgb(15_14_18/0.6)] sm:max-w-[620px] sm:rounded-[28px]"
      >
        {/* header — also the drag handle on phones */}
        <div
          className="relative px-6 pb-2 pt-4 sm:px-9 sm:pt-8"
          onPointerDown={onDragStart}
          onPointerMove={onDragMove}
          onPointerUp={onDragEnd}
          style={{ touchAction: sheet ? 'none' : undefined }}
        >
          <span aria-hidden className="mx-auto mb-4 block h-1 w-10 rounded-full bg-[var(--hx-line)] sm:hidden" />
          <div className="flex items-center justify-between" data-rise>
            <p className="hx-label mb-0 flex items-center gap-2">
              <span className="hv-sphere inline-block h-2 w-2 rounded-full" />
              {status === 'sent' ? 'Brief received' : `Step ${step + 1} of 3`}
            </p>
            <button type="button" onClick={close} aria-label="Close" className="hx-icon-btn -mr-2 h-10 w-10 hover:bg-[var(--hx-ink)]/[0.06]">
              <X className="h-5 w-5" strokeWidth={1.5} />
            </button>
          </div>
          {status !== 'sent' && (
            <div className="mt-4 grid grid-cols-3 gap-1.5" aria-hidden data-rise>
              {STEPS.map((_, i) => (
                <span key={i} className="h-[3px] overflow-hidden rounded-full bg-[var(--hx-line)]">
                  <span
                    className="block h-full origin-left rounded-full bg-[var(--hx-violet)] transition-transform duration-700"
                    style={{ transform: `scaleX(${i <= step ? 1 : 0})`, transitionTimingFunction: 'var(--hx-ease)' }}
                  />
                </span>
              ))}
            </div>
          )}
        </div>

        <form
          className="flex min-h-0 flex-1 flex-col"
          noValidate
          onSubmit={(e) => {
            e.preventDefault()
            next()
          }}
        >
          <input ref={honeypot} type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden className="absolute -left-[9999px] h-0 w-0 opacity-0" />
          <div ref={body} className="min-h-0 overflow-y-auto overflow-x-hidden px-6 pb-2 pt-4 sm:px-9">
            <div data-step>
              {status === 'sent' ? (
                <div className="relative py-6 text-center">
                  <div ref={burst} aria-hidden className="pointer-events-none absolute left-1/2 top-12">
                    {Array.from({ length: 22 }, (_, i) => (
                      <span key={i} className="hv-sphere absolute h-3 w-3 rounded-full opacity-0" />
                    ))}
                  </div>
                  <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[var(--hx-violet)] text-white">
                    <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                      <path d="M5 12.5l4.5 4.5L19 7.5" className="hx-draw" />
                    </svg>
                  </span>
                  <h2 id="lead-title" className="hx-h2 mt-6 !text-[clamp(1.8rem,4vw,2.4rem)]">
                    Thanks, {contact.name.trim().split(' ')[0] || 'there'}.
                  </h2>
                  <p className="hx-lead mx-auto mt-3">We’ll review your brief and reach out within one business day with times for a 30-minute call.</p>
                </div>
              ) : (
                <>
                  <h2 id="lead-title" className="hx-h2 mb-6 !text-[clamp(1.8rem,4vw,2.6rem)]" data-rise>
                    {STEPS[step]}
                  </h2>

                  {step === 0 && (
                    <fieldset className="m-0 border-0 p-0" data-rise>
                      <legend className="hx-label mb-3">Pick everything that applies</legend>
                      <div className="flex flex-wrap gap-2">
                        {NEEDS.map((n, i) => (
                          <Chip
                            key={n}
                            label={n}
                            on={needs.includes(n)}
                            autoFocus={i === 0}
                            onToggle={() => setNeeds((x) => (x.includes(n) ? x.filter((y) => y !== n) : [...x, n]))}
                          />
                        ))}
                      </div>
                    </fieldset>
                  )}

                  {step === 1 && (
                    <div className="space-y-6" data-rise>
                      <fieldset className="m-0 border-0 p-0">
                        <legend className="hx-label mb-3">Timeline</legend>
                        <div className="flex flex-wrap gap-2" role="radiogroup" aria-label="Timeline">
                          {TIMELINES.map((t, i) => (
                            <Chip key={t} label={t} radio on={timeline === t} autoFocus={i === 0} onToggle={() => setTimeline(t)} />
                          ))}
                        </div>
                      </fieldset>
                      <fieldset className="m-0 border-0 p-0">
                        <legend className="hx-label mb-3">Budget (optional)</legend>
                        <div className="flex flex-wrap gap-2" role="radiogroup" aria-label="Budget">
                          {BUDGETS.map((b) => (
                            <Chip key={b} label={b} radio on={budget === b} onToggle={() => setBudget(budget === b ? '' : b)} />
                          ))}
                        </div>
                      </fieldset>
                    </div>
                  )}

                  {step === 2 && (
                    <div className="grid gap-3 sm:grid-cols-2" data-rise>
                      <Field label="Name" name="name" autoComplete="name" autoFocus value={contact.name} error={errors.name} onChange={setField('name')} onBlur={blurField('name')} />
                      <Field label="Company (optional)" name="company" autoComplete="organization" value={contact.company} onChange={setField('company')} />
                      <Field label="Work email" name="email" type="email" autoComplete="email" value={contact.email} error={errors.email} onChange={setField('email')} onBlur={blurField('email')} />
                      <Field label="Phone" name="phone" type="tel" autoComplete="tel" value={contact.phone} error={errors.phone} onChange={setField('phone')} onBlur={blurField('phone')} />
                      <Field label="Anything we should know? (optional)" name="details" multiline value={contact.details} onChange={setField('details')} className="sm:col-span-2" />
                    </div>
                  )}

                  <p role="alert" className={cn('mb-0 mt-4 min-h-[1.25rem] text-[14px] text-[#C2410C] transition-opacity', stepError || serverError ? 'opacity-100' : 'opacity-0')}>
                    {stepError || serverError}
                  </p>
                </>
              )}
            </div>
          </div>

          <div className="flex items-center justify-between gap-3 border-t border-[var(--hx-line)] px-6 py-4 sm:px-9 sm:py-5" data-rise>
            {status === 'sent' ? (
              <button type="button" onClick={close} className="hx-btn hx-btn--ink ml-auto" data-autofocus>
                <span className="hx-btn-fill" aria-hidden />
                <span className="hx-btn-label">
                  <span className="hx-btn-a">Back to the site</span>
                  <span className="hx-btn-b" aria-hidden>
                    Back to the site
                  </span>
                </span>
              </button>
            ) : (
              <>
                <button
                  type="button"
                  onClick={() => go(step - 1)}
                  className={cn('hx-icon-btn h-12 w-12 border border-[var(--hx-line)] transition-opacity', step === 0 && 'pointer-events-none opacity-0')}
                  aria-label="Previous step"
                  tabIndex={step === 0 ? -1 : 0}
                >
                  <ArrowLeft className="h-5 w-5" strokeWidth={1.5} />
                </button>
                <button type="submit" className={cn('hx-btn hx-btn--violet min-w-[11rem] justify-center', sending && 'pointer-events-none')} aria-busy={sending}>
                  <span className="hx-btn-fill" aria-hidden />
                  {sending ? (
                    <span className="flex items-center gap-3">
                      <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" aria-hidden />
                      Sending
                    </span>
                  ) : (
                    <span className="hx-btn-label">
                      <span className="hx-btn-a">
                        {label}
                        <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
                      </span>
                      <span className="hx-btn-b" aria-hidden>
                        {label}
                        <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
                      </span>
                    </span>
                  )}
                </button>
              </>
            )}
          </div>
        </form>
      </div>
    </div>,
    host
  )
}

/* ── Pieces ─────────────────────────────────────────────────────────────── */

function Chip({ label, on, onToggle, radio, autoFocus }: { label: string; on: boolean; onToggle: () => void; radio?: boolean; autoFocus?: boolean }) {
  return (
    <button
      type="button"
      role={radio ? 'radio' : 'checkbox'}
      aria-checked={on}
      onClick={onToggle}
      data-autofocus={autoFocus || undefined}
      className={cn('hx-chip', on && 'is-on')}
    >
      <span className="hx-chip-tick" aria-hidden>
        <Check className="h-3 w-3" strokeWidth={3} />
      </span>
      {label}
    </button>
  )
}

function Field({
  label,
  name,
  value,
  error,
  multiline,
  className,
  autoFocus,
  ...rest
}: {
  label: string
  name: string
  value: string
  error?: string
  multiline?: boolean
  className?: string
  autoFocus?: boolean
  type?: string
  autoComplete?: string
  onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void
  onBlur?: () => void
}) {
  const id = `lead-${name}`
  const shared = {
    id,
    name,
    value,
    placeholder: ' ',
    'aria-invalid': !!error,
    'aria-describedby': error ? `${id}-err` : undefined,
    'data-autofocus': autoFocus || undefined,
    className: 'hx-field-input',
    ...rest,
  }
  return (
    <div className={cn('hx-field', error && 'is-error', className)}>
      {multiline ? <textarea rows={3} {...shared} /> : <input {...shared} />}
      <label htmlFor={id} className="hx-field-label">
        {label}
      </label>
      <span className="hx-field-line" aria-hidden />
      {error && (
        <span id={`${id}-err`} className="hx-field-err">
          {error}
        </span>
      )}
    </div>
  )
}
