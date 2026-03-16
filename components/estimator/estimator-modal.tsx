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
    <div className="fixed inset-0 z-50">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-background/80 backdrop-blur-sm animate-in fade-in duration-200"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Modal Panel - Slide in from right on desktop, bottom on mobile */}
      <div className="absolute inset-y-0 right-0 w-full md:max-w-2xl bg-background border-l border-border shadow-2xl animate-in slide-in-from-right duration-300 md:duration-300 overflow-hidden flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-border/50 bg-background/95 backdrop-blur-sm">
          <div>
            <h2 className="text-lg font-semibold text-foreground">Project Cost Estimator</h2>
            <p className="text-sm text-foreground/60">Get your instant estimate</p>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-lg text-foreground/60 hover:text-foreground hover:bg-foreground/5 transition-colors"
            aria-label="Close estimator"
          >
            <X size={20} />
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
