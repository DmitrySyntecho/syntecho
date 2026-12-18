'use client'

import { useState } from 'react'
import { Calculator, ChevronRight, DollarSign, Clock } from 'lucide-react'
import { EstimatorModal } from './estimator-modal'
import { IconTile } from '@/components/redesign/kit/blocks'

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
        <div className={`rounded-[18px] bg-white p-4 ${className}`} style={{ boxShadow: '0 0 0 1px var(--rd-line) inset' }}>
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <IconTile icon="tools" size={44} />
              <div>
                <p className="text-[15px] font-medium" style={{ color: 'var(--rd-text)' }}>{headline}</p>
                <p className="text-[13px]" style={{ color: 'var(--rd-text-3)' }}>Free instant estimate</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setIsModalOpen(true)}
              className="rd-btn rd-btn-primary rd-btn-sm"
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
          type="button"
          onClick={() => setIsModalOpen(true)}
          className={`inline-flex items-center gap-2 font-medium transition-opacity hover:opacity-80 ${className}`}
          style={{ color: 'var(--rd-accent)' }}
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
      <div className={`rd-card rd-card-light p-6 md:p-8 ${className}`}>
        <div className="flex flex-col gap-6 md:flex-row md:items-center">
          {/* Icon */}
          <div className="flex-shrink-0">
            <IconTile icon="tools" size={64} />
          </div>

          {/* Content */}
          <div className="flex flex-1 flex-col gap-2">
            <h3 className="rd-h3 text-[22px]">
              {headline}
            </h3>
            <p className="rd-body" style={{ color: 'var(--rd-text-2)' }}>
              {description}
            </p>
            
            {/* Value Props */}
            <div className="mt-2 flex flex-wrap gap-4 text-[14px]" style={{ color: 'var(--rd-text-3)' }}>
              <div className="flex items-center gap-1.5">
                <Clock size={14} style={{ color: 'var(--rd-accent)' }} />
                <span>2 minutes</span>
              </div>
              <div className="flex items-center gap-1.5">
                <DollarSign size={14} style={{ color: 'var(--rd-accent)' }} />
                <span>Free estimate</span>
              </div>
            </div>
          </div>

          {/* CTA */}
          <div className="flex-shrink-0">
            <button
              type="button"
              onClick={() => setIsModalOpen(true)}
              className="rd-btn rd-btn-primary w-full md:w-auto"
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
