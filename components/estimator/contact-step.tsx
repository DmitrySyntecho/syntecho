'use client'

import { useState, useRef, useEffect, useCallback } from 'react'
import { Shield, Lock, Phone, Mail, CheckCircle, AlertCircle } from 'lucide-react'

interface ContactData {
  email: string
  phone: string
}

interface ContactStepProps {
  value: ContactData
  onChange: (data: ContactData) => void
  onSubmit: () => void
  submitting?: boolean
}

function validateEmail(email: string): string | null {
  if (!email) return 'Email is required'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return 'Please enter a valid email address'
  return null
}

function validatePhone(phone: string): string | null {
  if (!phone) return 'Phone number is required'
  const digits = phone.replace(/\D/g, '')
  if (digits.length < 10) return 'Please enter a valid phone number'
  return null
}

function formatPhone(raw: string): string {
  const digits = raw.replace(/\D/g, '').slice(0, 10)
  if (digits.length <= 3) return digits
  if (digits.length <= 6) return `(${digits.slice(0, 3)}) ${digits.slice(3)}`
  return `(${digits.slice(0, 3)}) ${digits.slice(3, 6)}-${digits.slice(6)}`
}

export function ContactStep({ value, onChange, onSubmit, submitting }: ContactStepProps) {
  const [emailTouched, setEmailTouched] = useState(false)
  const [phoneTouched, setPhoneTouched] = useState(false)
  const emailRef = useRef<HTMLInputElement>(null)
  const phoneRef = useRef<HTMLInputElement>(null)

  const emailError = emailTouched ? validateEmail(value.email) : null
  const phoneError = phoneTouched ? validatePhone(value.phone) : null

  const emailValid = validateEmail(value.email) === null
  const phoneValid = validatePhone(value.phone) === null
  const canSubmit = emailValid && phoneValid && !submitting

  // Auto-focus email on mount
  useEffect(() => {
    emailRef.current?.focus()
  }, [])

  const handleEmailChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    onChange({ ...value, email: e.target.value })
  }, [value, onChange])

  const handlePhoneChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatPhone(e.target.value)
    onChange({ ...value, phone: formatted })
  }, [value, onChange])

  const handleEmailKeyDown = useCallback((e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      setEmailTouched(true)
      if (emailValid) {
        phoneRef.current?.focus()
      }
    }
  }, [emailValid])

  const handlePhoneKeyDown = useCallback((e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      setPhoneTouched(true)
      if (canSubmit) {
        onSubmit()
      }
    }
  }, [canSubmit, onSubmit])

  const ring = (error: string | null, ok: boolean) =>
    error
      ? { boxShadow: '0 0 0 1.5px #f87171 inset' }
      : ok
      ? { boxShadow: '0 0 0 1.5px var(--rd-signal) inset' }
      : undefined

  return (
    <div className="flex flex-col gap-6">

      {/* Email Field */}
      <div className="rd-field">
        <label htmlFor="estimator-email" className="flex items-center gap-2 text-[13px] font-medium" style={{ color: 'var(--rd-text-2)' }}>
          <Mail size={14} style={{ color: 'var(--rd-text-3)' }} />
          Work Email
        </label>
        <div className="relative">
          <input
            ref={emailRef}
            id="estimator-email"
            type="email"
            inputMode="email"
            autoComplete="email"
            placeholder="you@company.com"
            value={value.email}
            onChange={handleEmailChange}
            onBlur={() => setEmailTouched(true)}
            onKeyDown={handleEmailKeyDown}
            aria-invalid={emailError ? 'true' : 'false'}
            aria-describedby={emailError ? 'email-error' : 'email-hint'}
            className="pr-11"
            style={ring(emailError, emailValid && emailTouched)}
          />
          {/* Status icon */}
          <div className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2">
            {emailError ? (
              <AlertCircle size={18} className="text-red-400" />
            ) : emailValid && emailTouched ? (
              <CheckCircle size={18} style={{ color: 'var(--rd-signal)' }} />
            ) : null}
          </div>
        </div>
        {emailError ? (
          <p id="email-error" role="alert" className="flex items-center gap-1.5 text-[12px] font-medium text-red-500">
            <AlertCircle size={12} />
            {emailError}
          </p>
        ) : (
          <p id="email-hint" className="flex items-center gap-1.5 text-[12px]" style={{ color: 'var(--rd-text-3)' }}>
            <Lock size={11} />
            Your information is secure and only used to discuss your project.
          </p>
        )}
      </div>

      {/* Phone Field */}
      <div className="rd-field">
        <label htmlFor="estimator-phone" className="flex items-center gap-2 text-[13px] font-medium" style={{ color: 'var(--rd-text-2)' }}>
          <Phone size={14} style={{ color: 'var(--rd-text-3)' }} />
          Phone Number
        </label>
        <div className="relative">
          <input
            ref={phoneRef}
            id="estimator-phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            placeholder="(555) 000-0000"
            value={value.phone}
            onChange={handlePhoneChange}
            onBlur={() => setPhoneTouched(true)}
            onKeyDown={handlePhoneKeyDown}
            aria-invalid={phoneError ? 'true' : 'false'}
            aria-describedby={phoneError ? 'phone-error' : 'phone-hint'}
            className="pr-11"
            style={ring(phoneError, phoneValid && phoneTouched)}
          />
          {/* Status icon */}
          <div className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2">
            {phoneError ? (
              <AlertCircle size={18} className="text-red-400" />
            ) : phoneValid && phoneTouched ? (
              <CheckCircle size={18} style={{ color: 'var(--rd-signal)' }} />
            ) : null}
          </div>
        </div>
        {phoneError ? (
          <p id="phone-error" role="alert" className="flex items-center gap-1.5 text-[12px] font-medium text-red-500">
            <AlertCircle size={12} />
            {phoneError}
          </p>
        ) : (
          <p id="phone-hint" className="flex items-center gap-1.5 text-[12px]" style={{ color: 'var(--rd-text-3)' }}>
            <Lock size={11} />
            No spam. No selling your data. We will only call to discuss your project.
          </p>
        )}
      </div>

      {/* Security Trust Bar */}
      <div className="flex flex-col items-center justify-center gap-4 pb-1 pt-2 text-[12px] sm:flex-row" style={{ color: 'var(--rd-text-3)' }}>
        <div className="flex items-center gap-2">
          <Shield size={13} className="shrink-0" style={{ color: 'var(--rd-accent)' }} />
          <span>256-bit SSL Encrypted</span>
        </div>
        <div className="hidden h-3 w-px sm:block" style={{ background: 'var(--rd-line)' }} />
        <div className="flex items-center gap-2">
          <Lock size={13} className="shrink-0" style={{ color: 'var(--rd-accent)' }} />
          <span>Never shared or sold</span>
        </div>
        <div className="hidden h-3 w-px sm:block" style={{ background: 'var(--rd-line)' }} />
        <div className="flex items-center gap-2">
          <CheckCircle size={13} className="shrink-0" style={{ color: 'var(--rd-accent)' }} />
          <span>No obligation consultation</span>
        </div>
      </div>

    </div>
  )
}
