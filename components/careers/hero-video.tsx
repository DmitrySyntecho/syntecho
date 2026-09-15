'use client'

import * as React from 'react'
import { cn } from '@/lib/utils'

/**
 * Ambient background video for the careers hero.
 *
 * Layers on top of the still hero image rather than replacing it, so the image
 * is the poster, the fallback and the reduced-motion experience all at once —
 * there is never a blank frame or a flash.
 *
 * It opts out entirely (and downloads nothing) when the visitor asks for
 * reduced motion, or on narrow screens where a multi-megabyte loop is not worth
 * the data for a background that sits mostly under a scrim.
 */
export function HeroVideo({
  webm,
  mp4,
  className,
}: {
  webm?: string
  mp4: string
  className?: string
}) {
  const [allowed, setAllowed] = React.useState(false)
  const [visible, setVisible] = React.useState(false)
  const ref = React.useRef<HTMLVideoElement>(null)

  React.useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
    const wide = window.matchMedia('(min-width: 768px)')

    const decide = () => setAllowed(!reduced.matches && wide.matches)
    decide()

    reduced.addEventListener('change', decide)
    wide.addEventListener('change', decide)
    return () => {
      reduced.removeEventListener('change', decide)
      wide.removeEventListener('change', decide)
    }
  }, [])

  React.useEffect(() => {
    if (!allowed) return
    const video = ref.current
    if (!video) return

    // iOS only honours autoplay when muted is set on the element itself, not
    // just as an attribute in the markup.
    video.muted = true

    const reveal = () => setVisible(true)
    video.addEventListener('canplay', reveal, { once: true })
    // A blocked autoplay is not a failure here: the still image stays put.
    void video.play().catch(() => {})

    return () => video.removeEventListener('canplay', reveal)
  }, [allowed])

  if (!allowed) return null

  return (
    <video
      ref={ref}
      autoPlay
      loop
      muted
      playsInline
      preload="auto"
      aria-hidden="true"
      tabIndex={-1}
      className={cn(
        'pointer-events-none absolute inset-0 h-full w-full object-cover object-right transition-opacity duration-[1200ms] ease-out',
        visible ? 'opacity-100' : 'opacity-0',
        className
      )}
    >
      {webm && <source src={webm} type="video/webm" />}
      <source src={mp4} type="video/mp4" />
    </video>
  )
}
