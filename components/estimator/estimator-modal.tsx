'use client'

import { useEffect, useCallback } from 'react'
import { X } from 'lucide-react'
import { SoftwareProjectEstimator } from './software-project-estimator'

interface EstimatorModalProps {
  isOpen: boolean
  onClose: () => void
}

export function EstimatorModal({ isOpen, onClose }: EstimatorModalProps) {
  // Handle escape key
  const handleEscape = useCallback((e: KeyboardEvent) => {
    if (e.key === 'Escape') onClose()
  }, [onClose])

  useEffect(() => {
    if (isOpen) {
      document.addEventListener('keydown', handleEscape)
      document.body.style.overflow = 'hidden'
    }
    return () => {
      document.removeEventListener('keydown', handleEscape)
      document.body.style.overflow = ''
    }
  }, [isOpen, handleEscape])

  if (!isOpen) return null

  return (
    <div className="rd fixed inset-0 z-50">
      {/* Backdrop */}
      <div 
        className="rd-modal-backdrop absolute inset-0"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Modal Panel - Slide in from right on desktop, bottom on mobile */}
      <div
        className="absolute inset-y-0 right-0 flex w-full flex-col overflow-hidden animate-in slide-in-from-right duration-300 md:max-w-2xl"
        style={{ background: 'var(--rd-paper)', boxShadow: '0 0 0 1px rgba(13,11,26,0.06), 0 40px 100px -30px rgba(13,11,26,0.6)' }}
      >
        {/* Header */}
        <div className="flex items-center justify-between gap-4 border-b bg-white px-6 py-5" style={{ borderColor: 'var(--rd-line)' }}>
          <div>
            <h2 className="text-[19px] font-medium tracking-[-0.01em]" style={{ color: 'var(--rd-text)' }}>Project Cost Estimator</h2>
            <p className="text-[14px]" style={{ color: 'var(--rd-text-3)' }}>Get your instant estimate</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="grid h-10 w-10 flex-none place-items-center rounded-full transition-colors hover:bg-[color:var(--rd-line)]"
            style={{ background: 'var(--rd-paper)', color: 'var(--rd-text)' }}
            aria-label="Close estimator"
          >
            <X size={18} />
          </button>
        </div>

        {/* Content - Scrollable */}
        <div className="flex-1 overflow-y-auto">
          <SoftwareProjectEstimator mode="modal" />
        </div>
      </div>
    </div>
  )
}
