'use client'

/* ── Closing CTA ──────────────────────────────────────────────────────────────
   A cloth banner you can push around (gl/cloth), and a short form whose every
   state is felt: floating labels, a focus ring that draws itself around the
   field, a shake + message on invalid input, a button that collapses into a
   spinner while sending, a check that draws in on success, and a toast.
   Posts to /api/contact with the same payload as components/contact-form.tsx. */

import * as React from 'react'
import dynamic from 'next/dynamic'
import Link from 'next/link'
import { createPortal } from 'react-dom'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { cn } from '@/lib/utils'
import { CTA } from '@/lib/home-v3'
import { getCtmEmbedUrl, prepareCtmAttribution } from '@/lib/ctm-client'
import { formatUsPhone } from '@/lib/format'
import { env } from '../core/store'
import { Deferred } from '../core/deferred'
import { Kicker, KineticHeading, Button, Reveal, WRAP, gsap } from '../core/ui'

const ClothBanner = dynamic(() => import('../gl/cloth').then((m) => m.ClothBanner), { ssr: false })

type Status = 'idle' | 'submitting' | 'success' | 'error'
type Field = 'name' | 'email' | 'phone' | 'message'

const validate: Record<Field, (v: string) => string> = {
  name: (v) => (v.trim().length >= 2 ? '' : 'Tell us your name.'),
  email: (v) => (/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) ? '' : 'That email doesn’t look right.'),
  phone: (v) => (v.replace(/\D/g, '').length >= 10 ? '' : 'We need a number to reach you (10 digits).'),
  message: (v) => (v.trim().length >= 5 ? '' : 'A sentence about the project helps.'),
}

function FloatField({
  name,
  label,
  type = 'text',
  textarea,
  autoComplete,
  error,
  onBlur,
  onChange,
  value,
}: {
  name: Field
  label: string
  type?: string
  textarea?: boolean
  autoComplete?: string
  error: string
  value: string
  onBlur: () => void
  onChange: (v: string) => void
}) {
  const box = React.useRef<HTMLDivElement>(null)
  const prevErr = React.useRef('')
  React.useEffect(() => {
    if (error && error !== prevErr.current && box.current && !env.reduced) {
      gsap.fromTo(box.current, { x: 0 }, { keyframes: { x: [-9, 8, -6, 4, -2, 0] }, duration: 0.45, ease: 'power2.out' })
    }
    prevErr.current = error
  }, [error])
  const id = `cl-${name}`
  const Tag: React.ElementType = textarea ? 'textarea' : 'input'
  return (
    <div>
      <div ref={box} className="group/field relative">
        <Tag
          id={id}
          name={name}
          type={textarea ? undefined : type}
          placeholder=" "
          autoComplete={autoComplete}
          value={value}
          onChange={(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => onChange(e.target.value)}
          onBlur={onBlur}
          aria-invalid={!!error}
          aria-describedby={error ? `${id}-err` : undefined}
          rows={textarea ? 3 : undefined}
          className={cn(
            'peer block w-full resize-none rounded-2xl border bg-white/[0.04] px-5 pb-3 pt-7 text-[16px] text-[#F3F1EC] outline-none transition-colors duration-300',
            error ? 'border-[#ff6b6b]/70' : 'border-white/12 hover:border-white/25'
          )}
        />
        <label
          htmlFor={id}
          className="pointer-events-none absolute left-5 top-[1.15rem] origin-left text-[16px] text-white/50 transition-all duration-300 peer-focus:top-2.5 peer-focus:scale-[0.78] peer-focus:text-[var(--hx-cyan)] peer-[:not(:placeholder-shown)]:top-2.5 peer-[:not(:placeholder-shown)]:scale-[0.78]"
          style={{ transitionTimingFunction: 'var(--hx-ease)' }}
        >
          {label}
        </label>
        {/* focus ring that draws itself around the field */}
        <svg aria-hidden className="pointer-events-none absolute inset-0 h-full w-full overflow-visible">
          <rect
            x="0"
            y="0"
            width="100%"
            height="100%"
            rx="16"
            pathLength={1}
            fill="none"
            stroke="url(#cl-ring)"
            strokeWidth="1.5"
            strokeDasharray="1"
            className="transition-[stroke-dashoffset] duration-700 [stroke-dashoffset:1] group-focus-within/field:[stroke-dashoffset:0]"
            style={{ transitionTimingFunction: 'var(--hx-ease)' }}
          />
        </svg>
      </div>
      <div className={cn('grid transition-[grid-template-rows] duration-300', error ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]')}>
        <p id={`${id}-err`} className="mb-0 overflow-hidden pl-5 pt-1.5 text-[13px] text-[#ff8f8f]" role={error ? 'alert' : undefined}>
          {error}
        </p>
      </div>
    </div>
  )
}

function Toast({ status, message, onClose }: { status: Status; message: string; onClose: () => void }) {
  const show = status === 'success' || status === 'error'
  const [mounted, setMounted] = React.useState(false)
  React.useEffect(() => setMounted(true), [])
  React.useEffect(() => {
    if (!show) return
    const id = window.setTimeout(onClose, 6000)
    return () => window.clearTimeout(id)
  }, [show, onClose])
  if (!mounted) return null
  // portalled: ancestors with transforms would otherwise trap position:fixed
  return createPortal(
    <div
      aria-live="polite"
      className={cn(
        'fixed bottom-6 right-6 z-[80] flex max-w-sm items-start gap-4 rounded-2xl border border-white/10 bg-[#1A1820]/95 p-5 text-[#F3F1EC] shadow-[0_30px_80px_-20px_rgba(0,0,0,.6)] backdrop-blur transition-[translate,opacity] duration-700',
        show ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-[140%] opacity-0'
      )}
      style={{ transitionTimingFunction: 'var(--hx-ease)' }}
    >
      {show ? (
        <>
          <span className={cn('mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-full', status === 'success' ? 'bg-[var(--hx-cyan)]' : 'bg-[#ff6b6b]')}>
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="#0F0E12" strokeWidth="2.5" strokeLinecap="round">
              {status === 'success' ? <path d="M5 12.5l4.5 4.5L19 7.5" /> : <path d="M7 7l10 10M17 7L7 17" />}
            </svg>
          </span>
          <div>
            <p className="mb-0 font-medium">{status === 'success' ? 'Message received' : 'Not sent yet'}</p>
            <p className="mb-0 mt-1 text-sm text-white/65">{message}</p>
          </div>
          <button type="button" onClick={onClose} className="ml-2 text-white/50 transition-colors hover:text-white" aria-label="Dismiss notification">
            ×
          </button>
        </>
      ) : null}
    </div>,
    document.body
  )
}

function ClosingForm() {
  const [values, setValues] = React.useState<Record<Field, string>>({ name: '', email: '', phone: '', message: '' })
  const [errors, setErrors] = React.useState<Record<Field, string>>({ name: '', email: '', phone: '', message: '' })
  const [touched, setTouched] = React.useState<Partial<Record<Field, boolean>>>({})
  const [status, setStatus] = React.useState<Status>('idle')
  const [toastMsg, setToastMsg] = React.useState('')
  const startTime = React.useRef(0)
  const honeypot = React.useRef<HTMLInputElement>(null)

  const set = (f: Field) => (v: string) => {
    const next = f === 'phone' ? formatUsPhone(v) : v
    setValues((s) => ({ ...s, [f]: next }))
    if (touched[f]) setErrors((e) => ({ ...e, [f]: validate[f](next) }))
  }
  const blur = (f: Field) => () => {
    setTouched((t) => ({ ...t, [f]: true }))
    if (values[f]) setErrors((e) => ({ ...e, [f]: validate[f](values[f]) }))
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault()
    const next = Object.fromEntries((Object.keys(values) as Field[]).map((f) => [f, validate[f](values[f])])) as Record<Field, string>
    setErrors(next)
    setTouched({ name: true, email: true, phone: true, message: true })
    if (Object.values(next).some(Boolean)) return

    setStatus('submitting')
    const visitorSid = await prepareCtmAttribution()
    const payload = {
      name: values.name,
      email: values.email,
      phone: values.phone,
      company: '',
      message: values.message,
      honeypot: honeypot.current?.value ?? '',
      submittedAt: startTime.current || Date.now(),
      ctm: {
        caller_name: values.name,
        phone_number: values.phone,
        email: values.email,
        message: values.message,
        custom: { company: '', source: 'home-closing-form' },
        visitor_sid: visitorSid,
        embed_url: getCtmEmbedUrl(),
      },
    }
    try {
      const res = await fetch('/api/contact', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) })
      const data = await res.json().catch(() => ({}))
      if (!res.ok) {
        setToastMsg(data.error ?? 'Something went wrong. Please try again.')
        setStatus('error')
        return
      }
      setToastMsg('We’ll get back to you within one business day.')
      setStatus('success')
      setValues({ name: '', email: '', phone: '', message: '' })
      setTouched({})
      startTime.current = 0
    } catch {
      setToastMsg('Network error. Check your connection and try again.')
      setStatus('error')
    }
  }

  const closeToast = React.useCallback(() => setStatus((s) => (s === 'success' || s === 'error' ? 'idle' : s)), [])
  const [done, setDone] = React.useState(false)
  React.useEffect(() => {
    if (status === 'success') setDone(true)
  }, [status])

  if (done) {
    return (
      <div className="flex min-h-[22rem] flex-col items-start justify-center gap-6">
        <svg viewBox="0 0 64 64" className="h-16 w-16" fill="none" aria-hidden>
          <circle cx="32" cy="32" r="30" stroke="var(--hx-cyan)" strokeWidth="2" pathLength={1} strokeDasharray="1" className="animate-[hx-draw_.9s_var(--hx-ease)_both]" />
          <path d="M19 33l9 9 17-18" stroke="var(--hx-cyan)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray="1" className="animate-[hx-draw_.7s_.45s_var(--hx-ease)_both]" />
        </svg>
        <style>{`@keyframes hx-draw{from{stroke-dashoffset:1}to{stroke-dashoffset:0}}`}</style>
        <div>
          <p className="hx-h3 mb-0">Thanks — it’s with us.</p>
          <p className="hx-lead mb-0 mt-2">A senior engineer will read it and reply within one business day.</p>
        </div>
        <button type="button" onClick={() => setDone(false)} className="hx-label underline-offset-4 hover:underline">
          Send another
        </button>
        <Toast status={status} message={toastMsg} onClose={closeToast} />
      </div>
    )
  }

  const busy = status === 'submitting'
  return (
    <form
      onSubmit={submit}
      noValidate
      onFocusCapture={() => !startTime.current && (startTime.current = Date.now())}
      className="grid gap-4"
      aria-busy={busy}
    >
      <svg width="0" height="0" className="absolute" aria-hidden>
        <defs>
          <linearGradient id="cl-ring" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#14C8CC" />
            <stop offset="1" stopColor="#8B5CF6" />
          </linearGradient>
        </defs>
      </svg>
      <div aria-hidden="true" className="pointer-events-none absolute left-[-9999px] top-0 h-0 w-0 overflow-hidden opacity-0">
        <label htmlFor="cl-website">Website (leave blank)</label>
        <input ref={honeypot} id="cl-website" name="website_url" type="text" autoComplete="off" tabIndex={-1} />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <FloatField name="name" label="Your name" autoComplete="name" value={values.name} error={errors.name} onChange={set('name')} onBlur={blur('name')} />
        <FloatField name="email" label="Work email" type="email" autoComplete="email" value={values.email} error={errors.email} onChange={set('email')} onBlur={blur('email')} />
      </div>
      <FloatField name="phone" label="Phone" type="tel" autoComplete="tel" value={values.phone} error={errors.phone} onChange={set('phone')} onBlur={blur('phone')} />
      <FloatField name="message" label="What’s slowing the business down?" textarea value={values.message} error={errors.message} onChange={set('message')} onBlur={blur('message')} />
      <div className="mt-3 flex flex-wrap items-center gap-6">
        <Button
          type="submit"
          variant="violet"
          disabled={busy}
          className={cn('transition-[width,padding] duration-500', busy ? 'w-14 justify-center px-0' : 'w-auto')}
        >
          {busy ? (
            <span className="flex h-full w-full items-center justify-center" aria-label="Sending">
              <span className="h-5 w-5 animate-spin rounded-full border-2 border-white/30 border-t-white" />
            </span>
          ) : (
            <>
              Get the free assessment <ArrowRight className="h-[18px] w-[18px]" strokeWidth={1.5} />
            </>
          )}
        </Button>
        <Link href="/contact" className="group/l inline-flex items-center gap-1.5 text-[15px] text-white/70 transition-colors hover:text-white">
          Or book a 30-min call
          <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover/l:-translate-y-0.5 group-hover/l:translate-x-0.5" strokeWidth={1.5} />
        </Link>
      </div>
      <Toast status={status} message={toastMsg} onClose={closeToast} />
    </form>
  )
}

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
            <ClosingForm />
          </Reveal>
        </div>
      </div>
    </section>
  )
}
