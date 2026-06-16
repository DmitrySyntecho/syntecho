'use client'

import { useEffect, useRef } from 'react'
import { Lock, Phone } from 'lucide-react'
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
      <div className="space-y-3">
        {question.options?.map(option => (
          <button
            key={option}
            onClick={() => {
              onAnswer(option)
              // Auto-advance after selection with visual feedback delay
              if (onAutoAdvance) {
                setTimeout(onAutoAdvance, 350)
              }
            }}
            disabled={isLoading}
            className={`w-full p-4 text-left border-2 rounded-lg transition-all duration-200 active:scale-98 ${
              selectedAnswer === option
                ? 'border-primary bg-primary/5 shadow-sm'
                : 'border-border hover:border-primary/50 hover:bg-background/50'
            } disabled:opacity-50 disabled:cursor-not-allowed`}
          >
            <span className="font-medium text-foreground text-lg">{option}</span>
          </button>
        ))}
      </div>
    )
  }

  if (question.type === 'checkbox') {
    const selected = Array.isArray(selectedAnswer) ? selectedAnswer : []
    return (
      <div className="space-y-3">
        {question.options?.map(option => (
          <button
            key={option}
            onClick={() => {
              const newSelected = selected.includes(option)
                ? selected.filter(s => s !== option)
                : [...selected, option]
              onAnswer(newSelected)
            }}
            disabled={isLoading}
            className={`w-full p-4 text-left border-2 rounded-lg transition-all flex items-center gap-4 ${
              selected.includes(option)
                ? 'border-primary bg-primary/5 shadow-sm'
                : 'border-border hover:border-primary/50 hover:bg-background/50'
            } disabled:opacity-50 disabled:cursor-not-allowed`}
          >
            <input
              type="checkbox"
              checked={selected.includes(option)}
              onChange={() => {}}
              disabled={isLoading}
              className="w-6 h-6 cursor-pointer flex-shrink-0 accent-primary"
            />
            <span className="font-medium text-foreground text-lg">{option}</span>
          </button>
        ))}
      </div>
    )
  }

  if (question.type === 'text') {
    return (
      <div className="space-y-1">
        <input
          ref={inputRef}
          type="text"
          placeholder={question.placeholder}
          value={selectedAnswer || ''}
          onChange={e => onAnswer(e.target.value)}
          onKeyDown={handleKeyDown}
          disabled={isLoading}
          className="w-full px-4 py-3 text-lg border-2 border-border rounded-lg focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/20 bg-background text-foreground placeholder:text-foreground/40 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
          autoComplete="off"
        />
        <p className="text-xs text-foreground/50 mt-2">Press Enter or click Next to continue</p>
      </div>
    )
  }

  if (question.type === 'email') {
    const isValidEmail = selectedAnswer && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(selectedAnswer as string)
    
    return (
      <div className="space-y-3">
        <div className="relative">
          <div className="flex items-center gap-2 px-4 py-3 bg-background/50 rounded-t-lg border-b border-border/50">
            <Lock size={16} className="text-primary/60 flex-shrink-0" />
            <span className="text-xs font-medium text-primary/80">Secure & Private</span>
          </div>
          <input
            ref={inputRef}
            type="email"
            placeholder={question.placeholder}
            value={selectedAnswer || ''}
            onChange={e => onAnswer(e.target.value)}
            onKeyDown={handleKeyDown}
            disabled={isLoading}
            className={`w-full px-4 py-3 text-lg border-2 rounded-b-lg focus:outline-none focus:ring-1 bg-background text-foreground placeholder:text-foreground/40 disabled:opacity-50 disabled:cursor-not-allowed transition-all ${
              isValidEmail
                ? 'border-primary focus:border-primary focus:ring-primary/20'
                : selectedAnswer
                ? 'border-red-300 focus:border-red-400 focus:ring-red-400/20'
                : 'border-border focus:border-primary focus:ring-primary/20'
            }`}
            autoComplete="email"
          />
        </div>
        <p className="text-xs text-foreground/50">
          We only use this to contact you about your request. No spam, no data selling.
        </p>
        {selectedAnswer && !isValidEmail && (
          <p className="text-xs text-red-600">Please enter a valid email address</p>
        )}
      </div>
    )
  }

  if (question.type === 'phone') {
    const phoneRegex = /^[\d\s\-\+\(\)]+$|^$/
    const isValidPhone = !selectedAnswer || phoneRegex.test(selectedAnswer as string)
    
    return (
      <div className="space-y-3">
        <div className="relative">
          <div className="flex items-center gap-2 px-4 py-3 bg-background/50 rounded-t-lg border-b border-border/50">
            <Lock size={16} className="text-primary/60 flex-shrink-0" />
            <span className="text-xs font-medium text-primary/80">Secure & Private</span>
          </div>
          <input
            ref={inputRef}
            type="tel"
            placeholder={question.placeholder || '(555) 000-0000'}
            inputMode="tel"
            value={selectedAnswer || ''}
            onChange={e => onAnswer(formatUsPhone(e.target.value))}
            onKeyDown={handleKeyDown}
            disabled={isLoading}
            className={`w-full px-4 py-3 text-lg border-2 rounded-b-lg focus:outline-none focus:ring-1 bg-background text-foreground placeholder:text-foreground/40 disabled:opacity-50 disabled:cursor-not-allowed transition-all ${
              isValidPhone
                ? 'border-border focus:border-primary focus:ring-primary/20'
                : 'border-red-300 focus:border-red-400 focus:ring-red-400/20'
            }`}
            autoComplete="tel"
          />
        </div>
        <p className="text-xs text-foreground/50">
          Your information is secure and will only be used for project communication.
        </p>
        {selectedAnswer && !isValidPhone && (
          <p className="text-xs text-red-600">Please enter a valid phone number</p>
        )}
      </div>
    )
  }

  return null
}
