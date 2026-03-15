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

  return (
    <div className="space-y-6">

      {/* Email Field */}
      <div className="space-y-2">
        <label htmlFor="estimator-email" className="flex items-center gap-2 text-sm font-semibold text-foreground">
          <Mail size={14} className="text-foreground/50" />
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
            className={`w-full px-4 py-3.5 pr-11 text-base border-2 rounded-xl bg-background text-foreground placeholder:text-foreground/30 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-0 ${
              emailError
                ? 'border-red-400/70 focus:border-red-400 focus:ring-red-400/20'
                : emailValid && emailTouched
                ? 'border-green-400/70 focus:border-green-400 focus:ring-green-400/20'
                : 'border-border focus:border-primary focus:ring-primary/15'
            }`}
          />
          {/* Status icon */}
          <div className="absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none">
            {emailError ? (
              <AlertCircle size={18} className="text-red-400" />
            ) : emailValid && emailTouched ? (
              <CheckCircle size={18} className="text-green-400" />
            ) : null}
          </div>
        </div>
        {emailError ? (
          <p id="email-error" role="alert" className="flex items-center gap-1.5 text-xs text-red-400 font-medium">
            <AlertCircle size={12} />
            {emailError}
          </p>
        ) : (
          <p id="email-hint" className="flex items-center gap-1.5 text-xs text-foreground/40">
            <Lock size={11} />
            Your information is secure and only used to discuss your project.
          </p>
        )}
      </div>

      {/* Phone Field */}
      <div className="space-y-2">
        <label htmlFor="estimator-phone" className="flex items-center gap-2 text-sm font-semibold text-foreground">
          <Phone size={14} className="text-foreground/50" />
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
            className={`w-full px-4 py-3.5 pr-11 text-base border-2 rounded-xl bg-background text-foreground placeholder:text-foreground/30 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-0 ${
              phoneError
                ? 'border-red-400/70 focus:border-red-400 focus:ring-red-400/20'
                : phoneValid && phoneTouched
                ? 'border-green-400/70 focus:border-green-400 focus:ring-green-400/20'
                : 'border-border focus:border-primary focus:ring-primary/15'
            }`}
          />
          {/* Status icon */}
          <div className="absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none">
            {phoneError ? (
              <AlertCircle size={18} className="text-red-400" />
            ) : phoneValid && phoneTouched ? (
              <CheckCircle size={18} className="text-green-400" />
            ) : null}
          </div>
        </div>
        {phoneError ? (
          <p id="phone-error" role="alert" className="flex items-center gap-1.5 text-xs text-red-400 font-medium">
            <AlertCircle size={12} />
            {phoneError}
          </p>
        ) : (
          <p id="phone-hint" className="flex items-center gap-1.5 text-xs text-foreground/40">
            <Lock size={11} />
            No spam. No selling your data. We will only call to discuss your project.
          </p>
        )}
      </div>

      {/* Security Trust Bar */}
      <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2 pb-1">
        <div className="flex items-center gap-2 text-xs text-foreground/40">
          <Shield size={13} className="text-primary/50 shrink-0" />
          <span>256-bit SSL Encrypted</span>
        </div>
        <div className="hidden sm:block w-px h-3 bg-border/50" />
        <div className="flex items-center gap-2 text-xs text-foreground/40">
          <Lock size={13} className="text-primary/50 shrink-0" />
          <span>Never shared or sold</span>
        </div>
        <div className="hidden sm:block w-px h-3 bg-border/50" />
        <div className="flex items-center gap-2 text-xs text-foreground/40">
          <CheckCircle size={13} className="text-primary/50 shrink-0" />
          <span>No obligation consultation</span>
        </div>
      </div>

    </div>
  )
}
