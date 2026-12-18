'use client'

import { useRef, useState } from 'react'
import { Send, CheckCircle, AlertCircle, Loader2 } from 'lucide-react'
import { cn } from '@/lib/utils'
import { getCtmEmbedUrl, prepareCtmAttribution } from '@/lib/ctm-client'
import { formatUsPhone } from '@/lib/format'

interface ContactFormProps {
  /** 'full' shows all fields; 'compact' shows name/email/message only */
  variant?: 'full' | 'compact'
  className?: string
}

type Status = 'idle' | 'submitting' | 'success' | 'error'

export function ContactForm({ variant = 'full', className }: ContactFormProps) {
  const [status, setStatus] = useState<Status>('idle')
  const [errorMsg, setErrorMsg] = useState('')
  const formRef = useRef<HTMLFormElement>(null)
  // Anti-spam timing: start on first user interaction, not on mount.
  const startTimeRef = useRef<number>(0)

  function markInteracted() {
    if (!startTimeRef.current) startTimeRef.current = Date.now()
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setStatus('submitting')
    setErrorMsg('')

    const fd = new FormData(e.currentTarget)
    const phone = (fd.get('phone') as string) || ''
    const visitorSid = await prepareCtmAttribution()

    const ctm = {
      caller_name: fd.get('name') as string,
      phone_number: phone,
      email: fd.get('email') as string,
      message: fd.get('message') as string,
      custom: { company: fd.get('company') as string, source: 'contact-form' },
      visitor_sid: visitorSid,
      embed_url: getCtmEmbedUrl(),
    }

    // SOP §6.3: server proxy (browser→CTM blocked by authenticity token).
    const payload = {
      name:        fd.get('name') as string,
      email:       fd.get('email') as string,
      phone,
      company:     fd.get('company') as string,
      message:     fd.get('message') as string,
      honeypot:    fd.get('website_url') as string,
      submittedAt: startTimeRef.current || Date.now(),
      ctm,
    }

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })

      const data = await res.json()

      if (!res.ok) {
        setErrorMsg(data.error ?? 'Something went wrong.')
        setStatus('error')
        return
      }

      setStatus('success')
      formRef.current?.reset()
    } catch {
      setErrorMsg('Network error. Please check your connection and try again.')
      setStatus('error')
    }
  }

  const inputClass =
    'w-full rounded-[12px] bg-white px-[15px] py-[13px] text-[15px] text-[color:var(--rd-text,#0d0b1a)] outline-none shadow-[inset_0_0_0_1px_#e4e2ee] transition-shadow placeholder:text-[#a4a1b6] hover:shadow-[inset_0_0_0_1px_#c9c5da] focus:shadow-[inset_0_0_0_1.5px_#7c3aed,0_0_0_4px_rgba(124,58,237,0.14)]'

  const labelClass = 'mb-[7px] block text-[13px] font-medium text-[#4d4a62]'

  if (status === 'success') {
    return (
      <div className={cn('flex flex-col items-center justify-center gap-4 rounded-[24px] bg-white p-12 text-center shadow-[0_0_0_1px_#e4e2ee]', className)}>
        <CheckCircle className="h-12 w-12 text-primary" />
        <div>
          <h3 className="text-xl font-bold text-foreground">Message received</h3>
          <p className="mt-1 text-muted-foreground">We&apos;ll get back to you within 24 hours.</p>
        </div>
        <button
          onClick={() => { setStatus('idle'); startTimeRef.current = 0 }}
          className="text-sm font-medium text-primary hover:underline"
        >
          Send another message
        </button>
      </div>
    )
  }

  return (
    <form
      ref={formRef}
      onSubmit={handleSubmit}
      onFocusCapture={markInteracted}
      onInputCapture={markInteracted}
      noValidate
      className={cn('relative flex flex-col gap-5 rounded-[24px] bg-white p-6 shadow-[0_0_0_1px_#e4e2ee,0_30px_70px_-40px_rgba(45,22,110,0.35)] md:p-8', className)}
    >
      {/* Honeypot — hidden from real users, bots fill it */}
      <div aria-hidden="true" className="absolute left-[-9999px] top-0 h-0 w-0 overflow-hidden opacity-0 pointer-events-none" tabIndex={-1}>
        <label htmlFor="website_url">Website (leave blank)</label>
        <input id="website_url" name="website_url" type="text" autoComplete="off" tabIndex={-1} />
      </div>

      {variant === 'full' ? (
        <>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="cf-name" className={labelClass}>
                Name <span className="text-[#7c3aed]">*</span>
              </label>
              <input id="cf-name" name="name" type="text" required autoComplete="name" placeholder="Jane Smith" className={inputClass} />
            </div>
            <div>
              <label htmlFor="cf-email" className={labelClass}>
                Email <span className="text-[#7c3aed]">*</span>
              </label>
              <input id="cf-email" name="email" type="email" required autoComplete="email" placeholder="jane@company.com" className={inputClass} />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="cf-phone" className={labelClass}>
                Phone <span className="text-[#7c3aed]">*</span>
              </label>
              <input id="cf-phone" name="phone" type="tel" inputMode="tel" required autoComplete="tel" placeholder="(561) 555-0142" className={inputClass} onInput={(e) => { e.currentTarget.value = formatUsPhone(e.currentTarget.value) }} />
            </div>
            <div>
              <label htmlFor="cf-company" className={labelClass}>Company</label>
              <input id="cf-company" name="company" type="text" autoComplete="organization" placeholder="Acme Inc." className={inputClass} />
            </div>
          </div>

          <div>
            <label htmlFor="cf-message" className={labelClass}>
              How can we help? <span className="text-[#7c3aed]">*</span>
            </label>
            <textarea
              id="cf-message"
              name="message"
              rows={5}
              required
              placeholder="Tell us about your project, goals, or the problems you&apos;re trying to solve..."
              className={cn(inputClass, 'resize-none')}
            />
          </div>
        </>
      ) : (
        <>
          <div>
            <label htmlFor="cf-compact-name" className={labelClass}>
              Name <span className="text-[#7c3aed]">*</span>
            </label>
            <input id="cf-compact-name" name="name" type="text" required autoComplete="name" placeholder="Jane Smith" className={inputClass} />
          </div>
          <div>
            <label htmlFor="cf-compact-email" className={labelClass}>
              Email <span className="text-[#7c3aed]">*</span>
            </label>
            <input id="cf-compact-email" name="email" type="email" required autoComplete="email" placeholder="jane@company.com" className={inputClass} />
          </div>
          <div>
            <label htmlFor="cf-compact-phone" className={labelClass}>
              Phone <span className="text-[#7c3aed]">*</span>
            </label>
            <input
              id="cf-compact-phone"
              name="phone"
              type="tel"
              inputMode="tel"
              required
              autoComplete="tel"
              placeholder="(561) 555-0142"
              className={inputClass}
              onInput={(e) => { e.currentTarget.value = formatUsPhone(e.currentTarget.value) }}
            />
          </div>
          <div>
            <label htmlFor="cf-compact-message" className={labelClass}>
              Message <span className="text-[#7c3aed]">*</span>
            </label>
            <textarea
              id="cf-compact-message"
              name="message"
              rows={3}
              required
              placeholder="How can we help?"
              className={cn(inputClass, 'resize-none')}
            />
          </div>
        </>
      )}

      {status === 'error' && (
        <div className="flex items-center gap-2 rounded-xl border border-red-500/25 bg-red-500/10 px-4 py-3 text-sm text-red-400">
          <AlertCircle className="h-4 w-4 shrink-0" />
          {errorMsg}
        </div>
      )}

      <div>
        <button
          type="submit"
          disabled={status === 'submitting'}
          className="rd-btn rd-btn-primary w-full disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {status === 'submitting' ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Sending...
            </>
          ) : (
            <>
              Send Message
              <Send className="h-4 w-4" />
            </>
          )}
        </button>
        <p className="microcopy text-center">No spam. We respond within 24 hours.</p>
      </div>
    </form>
  )
}
