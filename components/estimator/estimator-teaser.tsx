'use client'

import { useState } from 'react'
import { Calculator, ChevronRight, DollarSign, Clock } from 'lucide-react'
import { EstimatorModal } from './estimator-modal'

interface EstimatorTeaserProps {
  variant?: 'default' | 'compact' | 'inline'
  headline?: string
  description?: string
  ctaText?: string
  className?: string
}

export function EstimatorTeaser({
  variant = 'default',
  headline = 'Get Your Project Estimate',
  description = 'Answer a few questions about your project and get an instant cost and timeline estimate.',
  ctaText = 'Start Free Estimate',
  className = '',
}: EstimatorTeaserProps) {
  const [isModalOpen, setIsModalOpen] = useState(false)

  if (variant === 'compact') {
    return (
      <>
        <div className={`bg-gradient-to-br from-primary/5 via-primary/10 to-primary/5 border border-primary/20 rounded-xl p-4 ${className}`}>
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-primary/10">
                <Calculator size={20} className="text-primary" />
              </div>
              <div>
                <p className="font-semibold text-foreground text-sm">{headline}</p>
                <p className="text-xs text-foreground/60">Free instant estimate</p>
              </div>
            </div>
            <button
              onClick={() => setIsModalOpen(true)}
              className="flex items-center gap-1 px-4 py-2 text-sm font-semibold bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-all active:scale-95"
            >
              Start <ChevronRight size={14} />
            </button>
          </div>
        </div>
        <EstimatorModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
      </>
    )
  }

  if (variant === 'inline') {
    return (
      <>
        <button
          onClick={() => setIsModalOpen(true)}
          className={`inline-flex items-center gap-2 text-primary hover:text-primary/80 font-medium transition-colors ${className}`}
        >
          <Calculator size={16} />
          {ctaText}
          <ChevronRight size={14} />
        </button>
        <EstimatorModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
      </>
    )
  }

  // Default variant - full block
  return (
    <>
      <div className={`bg-gradient-to-br from-background via-primary/5 to-background border border-primary/20 rounded-2xl p-6 md:p-8 ${className}`}>
        <div className="flex flex-col md:flex-row md:items-center gap-6">
          {/* Icon */}
          <div className="flex-shrink-0">
            <div className="p-4 rounded-xl bg-primary/10 border border-primary/20">
              <Calculator size={32} className="text-primary" />
            </div>
          </div>

          {/* Content */}
          <div className="flex-1">
            <h3 className="text-xl md:text-2xl font-bold text-foreground mb-2 text-balance">
              {headline}
            </h3>
            <p className="text-foreground/70 mb-4 text-balance">
              {description}
            </p>
            
            {/* Value Props */}
            <div className="flex flex-wrap gap-4 text-sm text-foreground/60 mb-6">
              <div className="flex items-center gap-1.5">
                <Clock size={14} className="text-primary/70" />
                <span>2 minutes</span>
              </div>
              <div className="flex items-center gap-1.5">
                <DollarSign size={14} className="text-primary/70" />
                <span>Free estimate</span>
              </div>
            </div>
          </div>

          {/* CTA */}
          <div className="flex-shrink-0">
            <button
              onClick={() => setIsModalOpen(true)}
              className="flex items-center justify-center gap-2 w-full md:w-auto px-6 py-3 text-base font-semibold bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-all active:scale-95 shadow-lg shadow-primary/20"
            >
              {ctaText} <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>
      <EstimatorModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </>
  )
}
