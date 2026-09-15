'use client'

import * as React from 'react'
import { cn } from '@/lib/utils'

/**
 * Ambient background video for the careers hero.
 *
 * Layers on top of the still hero image rather than replacing it, so the image
 * is the poster and the fallback at once — there is never a blank frame. If
 * autoplay is refused or the file fails to decode, the still simply stays.
 *
 * The loop plays for everyone, by product decision: it is deliberately slow,
 * sits under a heavy scrim, and weighs ~110 KB. It is not gated on
 * prefers-reduced-motion.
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
  const [visible, setVisible] = React.useState(false)
  const ref = React.useRef<HTMLVideoElement>(null)

  React.useEffect(() => {
    const video = ref.current
    if (!video) return

    // iOS only honours autoplay when muted is set on the element itself, not
    // just as an attribute in the markup.
    video.muted = true

    const reveal = () => setVisible(true)

    // On a warm cache the video can be ready before this effect runs, so the
    // events below would never fire and the element would stay at opacity 0
    // while happily playing underneath. Check the current state first.
    if (video.readyState >= 2 /* HAVE_CURRENT_DATA */) reveal()

    video.addEventListener('loadeddata', reveal)
    video.addEventListener('playing', reveal)

    // A blocked autoplay is not a failure here: the still image stays put.
    void video.play().catch(() => {})

    return () => {
      video.removeEventListener('loadeddata', reveal)
      video.removeEventListener('playing', reveal)
    }
  }, [])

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
