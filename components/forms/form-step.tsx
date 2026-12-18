'use client'

import { useEffect, useRef } from 'react'
import { Lock } from 'lucide-react'
import { Question } from '@/lib/form-configs/types'
import { formatUsPhone } from '@/lib/format'

interface FormStepProps {
  question: Question
  selectedAnswer: string | string[] | undefined
  onAnswer: (answer: string | string[]) => void
  isLoading?: boolean
  onAutoAdvance?: () => void
}

export function FormStep({ question, selectedAnswer, onAnswer, isLoading, onAutoAdvance }: FormStepProps) {
  const inputRef = useRef<HTMLInputElement>(null)

  // Auto-focus first input on mount
  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.focus()
    }
  }, [])

  // Handle Enter key for text/email inputs
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && selectedAnswer && !isLoading && onAutoAdvance) {
      onAutoAdvance()
    }
  }

  if (question.type === 'multiple-choice') {
    return (
      <div className="grid gap-2.5">
        {question.options?.map(option => (
          <button
            key={option}
            type="button"
            onClick={() => {
              onAnswer(option)
              // Auto-advance after selection with visual feedback delay
              if (onAutoAdvance) {
                setTimeout(onAutoAdvance, 350)
              }
            }}
            disabled={isLoading}
            data-selected={selectedAnswer === option ? '' : undefined}
            className="rd-option w-full disabled:cursor-not-allowed disabled:opacity-50"
          >
            <span
              className="grid h-5 w-5 flex-none place-items-center rounded-full transition-colors duration-300"
              style={{ boxShadow: `0 0 0 1.5px ${selectedAnswer === option ? 'var(--rd-accent)' : 'var(--rd-line)'} inset` }}
              aria-hidden="true"
            >
              {selectedAnswer === option && <span className="h-2.5 w-2.5 rounded-full" style={{ background: 'var(--rd-accent)' }} />}
            </span>
            <span className="text-[16px]">{option}</span>
          </button>
        ))}
      </div>
    )
  }

  if (question.type === 'checkbox') {
    const selected = Array.isArray(selectedAnswer) ? selectedAnswer : []
    return (
      <div className="grid gap-2.5">
        {question.options?.map(option => (
          <button
            key={option}
            type="button"
            onClick={() => {
              const newSelected = selected.includes(option)
                ? selected.filter(s => s !== option)
                : [...selected, option]
              onAnswer(newSelected)
            }}
            disabled={isLoading}
            data-selected={selected.includes(option) ? '' : undefined}
            className="rd-option w-full disabled:cursor-not-allowed disabled:opacity-50"
          >
            <input
              type="checkbox"
              checked={selected.includes(option)}
              onChange={() => {}}
              disabled={isLoading}
              tabIndex={-1}
              className="h-5 w-5 flex-shrink-0 cursor-pointer accent-[#7c3aed]"
            />
            <span className="text-[16px]">{option}</span>
          </button>
        ))}
      </div>
    )
  }

  if (question.type === 'text') {
    return (
      <div className="flex flex-col gap-2">
        <label className="rd-field">
          <input
            ref={inputRef}
            type="text"
            placeholder={question.placeholder}
            value={selectedAnswer || ''}
            onChange={e => onAnswer(e.target.value)}
            onKeyDown={handleKeyDown}
            disabled={isLoading}
            className="disabled:cursor-not-allowed disabled:opacity-50"
            autoComplete="off"
          />
        </label>
        <p className="text-[13px]" style={{ color: 'var(--rd-text-3)' }}>Press Enter or click Next to continue</p>
      </div>
    )
  }

  if (question.type === 'email') {
    const isValidEmail = selectedAnswer && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(selectedAnswer as string)
    
    return (
      <div className="flex flex-col gap-3">
        <label className="rd-field">
          <span className="flex items-center gap-1.5">
            <Lock size={14} className="flex-shrink-0" style={{ color: 'var(--rd-accent)' }} />
            Secure & Private
          </span>
          <input
            ref={inputRef}
            type="email"
            placeholder={question.placeholder}
            value={selectedAnswer || ''}
            onChange={e => onAnswer(e.target.value)}
            onKeyDown={handleKeyDown}
            disabled={isLoading}
            aria-invalid={selectedAnswer && !isValidEmail ? true : undefined}
            className="disabled:cursor-not-allowed disabled:opacity-50"
            style={selectedAnswer && !isValidEmail ? { boxShadow: '0 0 0 1.5px #d92d20 inset' } : undefined}
            autoComplete="email"
          />
        </label>
        <p className="text-[13px]" style={{ color: 'var(--rd-text-3)' }}>
          We only use this to contact you about your request. No spam, no data selling.
        </p>
        {selectedAnswer && !isValidEmail && (
          <p className="text-[13px]" style={{ color: '#b42318' }} role="alert">Please enter a valid email address</p>
        )}
      </div>
    )
  }

  if (question.type === 'phone') {
    const phoneRegex = /^[\d\s\-\+\(\)]+$|^$/
    const isValidPhone = !selectedAnswer || phoneRegex.test(selectedAnswer as string)
    
    return (
      <div className="flex flex-col gap-3">
        <label className="rd-field">
          <span className="flex items-center gap-1.5">
            <Lock size={14} className="flex-shrink-0" style={{ color: 'var(--rd-accent)' }} />
            Secure & Private
          </span>
          <input
            ref={inputRef}
            type="tel"
            placeholder={question.placeholder || '(555) 000-0000'}
            inputMode="tel"
            value={selectedAnswer || ''}
            onChange={e => onAnswer(formatUsPhone(e.target.value))}
            onKeyDown={handleKeyDown}
            disabled={isLoading}
            aria-invalid={!isValidPhone ? true : undefined}
            className="disabled:cursor-not-allowed disabled:opacity-50"
            style={!isValidPhone ? { boxShadow: '0 0 0 1.5px #d92d20 inset' } : undefined}
            autoComplete="tel"
          />
        </label>
        <p className="text-[13px]" style={{ color: 'var(--rd-text-3)' }}>
          Your information is secure and will only be used for project communication.
        </p>
        {selectedAnswer && !isValidPhone && (
          <p className="text-[13px]" style={{ color: '#b42318' }} role="alert">Please enter a valid phone number</p>
        )}
      </div>
    )
  }

  return null
}
