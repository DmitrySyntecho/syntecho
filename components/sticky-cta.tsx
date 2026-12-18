'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { ArrowRight, X } from 'lucide-react'
import { cn } from '@/lib/utils'

export function StickyCTA() {
  const [visible, setVisible] = useState(false)
  const [dismissed, setDismissed] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      // Show after scrolling 600px
      setVisible(window.scrollY > 600)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  if (dismissed) return null

  return (
    <div
      className={cn(
        'fixed bottom-0 left-0 right-0 z-40 transition-all duration-300',
        visible ? 'translate-y-0 opacity-100' : 'translate-y-full opacity-0'
      )}
    >
      <div className="rd border-t backdrop-blur-md" style={{ background: 'rgba(13,11,26,0.92)', borderColor: 'var(--rd-line-dark)' }}>
        <div className="rd-container flex items-center justify-between py-3">
          <p className="hidden text-[14px] sm:block" style={{ color: 'var(--rd-on-dark-2)' }}>
            Ready to fix your systems? Get a free assessment.
          </p>
          <div className="flex flex-1 items-center justify-end gap-3">
            <Link
              href="/contact"
              className="text-[14px] font-medium transition-colors hover:text-white"
              style={{ color: 'var(--rd-on-dark-2)' }}
            >
              Book a Call
            </Link>
            <Link
              href="/tools/ai-readiness-assessment"
              className="rd-btn rd-btn-primary rd-btn-sm"
            >
              Get an Assessment <ArrowRight className="h-3.5 w-3.5" />
            </Link>
            <button
              type="button"
              onClick={() => setDismissed(true)}
              className="ml-1 grid h-9 w-9 place-items-center rounded-full transition-colors hover:text-white"
              style={{ color: 'var(--rd-on-dark-3)' }}
              aria-label="Dismiss"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
