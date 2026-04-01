'use client'

import { useState } from 'react'
import { X } from 'lucide-react'
import { FormWrapper } from './form-wrapper'
import { FormConfig } from '@/lib/form-configs/types'

interface FormModalProps {
  config: FormConfig
  trigger: React.ReactNode
  onClose?: () => void
}

export function FormModal({ config, trigger, onClose }: FormModalProps) {
  const [isOpen, setIsOpen] = useState(false)

  const handleClose = () => {
    setIsOpen(false)
    onClose?.()
  }

  return (
    <>
      <button onClick={() => setIsOpen(true)} className="w-full">
        {trigger}
      </button>

      {isOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-background rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 flex justify-between items-center p-6 border-b border-border bg-background">
              <h2 className="text-xl font-semibold text-foreground">{config.title}</h2>
              <button
                onClick={handleClose}
                className="p-1 text-foreground/60 hover:text-foreground transition-colors"
              >
                <X size={24} />
              </button>
            </div>

            <div className="p-6">
              <FormWrapper config={config} />
            </div>
          </div>
        </div>
      )}
    </>
  )
}
