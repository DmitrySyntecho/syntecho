'use client'

import { useState } from 'react'
import { createPortal } from 'react-dom'
import { ArrowRight, X } from 'lucide-react'
import { FormWrapper } from './form-wrapper'
import { FormConfig, FormData } from '@/lib/form-configs/types'

interface FormModalProps {
  config: FormConfig
  trigger?: React.ReactNode
  /** Label for the default trigger button when no custom `trigger` is given. */
  triggerLabel?: string
  /** Accepted for callers that pass it; submission is handled by FormWrapper. */
  onComplete?: (data: FormData) => void | Promise<void>
  onClose?: () => void
}

export function FormModal({ config, trigger, triggerLabel, onClose }: FormModalProps) {
  const [isOpen, setIsOpen] = useState(false)

  const handleClose = () => {
    setIsOpen(false)
    onClose?.()
  }

  return (
    <>
      {trigger ? (
        <button type="button" onClick={() => setIsOpen(true)} className="w-full">
          {trigger}
        </button>
      ) : (
        <button type="button" onClick={() => setIsOpen(true)} className="rd-btn rd-btn-primary rd-btn-sm">
          {triggerLabel ?? config.title}
          <ArrowRight className="h-4 w-4" />
        </button>
      )}

      {isOpen && createPortal(
        <div className="rd fixed inset-0 z-[150] flex items-end justify-center p-0 sm:items-center sm:p-4" role="dialog" aria-modal="true" aria-labelledby="form-modal-title">
          <div className="rd-modal-backdrop absolute inset-0" onClick={handleClose} />
          <div className="rd-modal-panel relative flex max-h-[92vh] w-full max-w-2xl flex-col overflow-hidden rounded-t-[24px] bg-white sm:rounded-[24px]">
            <div className="flex items-center justify-between gap-4 border-b px-6 py-5 md:px-8" style={{ borderColor: 'var(--rd-line)' }}>
              <h2 id="form-modal-title" className="text-[20px] font-medium leading-tight tracking-[-0.02em]" style={{ color: 'var(--rd-text)' }}>
                {config.title}
              </h2>
              <button
                type="button"
                onClick={handleClose}
                aria-label="Close"
                className="grid h-10 w-10 flex-none place-items-center rounded-full transition-colors hover:bg-[color:var(--rd-line)]"
                style={{ background: 'var(--rd-paper)', color: 'var(--rd-text)' }}
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="overflow-y-auto px-6 py-7 md:px-8">
              <FormWrapper config={config} />
            </div>
          </div>
        </div>,
        document.body
      )}
    </>
  )
}
