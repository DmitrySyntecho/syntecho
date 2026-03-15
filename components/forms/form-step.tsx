'use client'

import { Question } from '@/lib/form-configs/types'

interface FormStepProps {
  question: Question
  selectedAnswer: string | string[] | undefined
  onAnswer: (answer: string | string[]) => void
  isLoading?: boolean
}

export function FormStep({ question, selectedAnswer, onAnswer, isLoading }: FormStepProps) {
  if (question.type === 'multiple-choice') {
    return (
      <div className="space-y-3">
        {question.options?.map(option => (
          <button
            key={option}
            onClick={() => onAnswer(option)}
            disabled={isLoading}
            className={`w-full p-4 text-left border-2 rounded-lg transition-all ${
              selectedAnswer === option
                ? 'border-primary bg-primary/5'
                : 'border-border hover:border-primary/50'
            } disabled:opacity-50 disabled:cursor-not-allowed`}
          >
            <span className="font-medium text-foreground">{option}</span>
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
            className={`w-full p-4 text-left border-2 rounded-lg transition-all flex items-center gap-3 ${
              selected.includes(option)
                ? 'border-primary bg-primary/5'
                : 'border-border hover:border-primary/50'
            } disabled:opacity-50 disabled:cursor-not-allowed`}
          >
            <input
              type="checkbox"
              checked={selected.includes(option)}
              onChange={() => {}}
              disabled={isLoading}
              className="w-5 h-5 cursor-pointer"
            />
            <span className="font-medium text-foreground">{option}</span>
          </button>
        ))}
      </div>
    )
  }

  if (question.type === 'text') {
    return (
      <div>
        <input
          type="text"
          placeholder={question.placeholder}
          value={selectedAnswer || ''}
          onChange={e => onAnswer(e.target.value)}
          disabled={isLoading}
          className="w-full px-4 py-3 border-2 border-border rounded-lg focus:outline-none focus:border-primary bg-background text-foreground placeholder:text-foreground/50 disabled:opacity-50 disabled:cursor-not-allowed"
        />
      </div>
    )
  }

  if (question.type === 'email') {
    return (
      <div>
        <input
          type="email"
          placeholder={question.placeholder}
          value={selectedAnswer || ''}
          onChange={e => onAnswer(e.target.value)}
          disabled={isLoading}
          className="w-full px-4 py-3 border-2 border-border rounded-lg focus:outline-none focus:border-primary bg-background text-foreground placeholder:text-foreground/50 disabled:opacity-50 disabled:cursor-not-allowed"
        />
      </div>
    )
  }

  return null
}
