'use client'

/* ── Deferred ─────────────────────────────────────────────────────────────────
   Mounts a WebGL effect only while its section is near the viewport and
   unmounts it (freeing the GL context, shaders, textures and buffers) once
   the reader is far away. Browsers cap live WebGL contexts at ~16 and budget
   phones run out of GPU memory long before that, so the page keeps two or
   three effects alive at a time instead of all of them.

   Hysteresis keeps it from thrashing: mount when within `ahead` viewports,
   unmount only when more than `behind` viewports away. */

import * as React from 'react'

export function Deferred({
  children,
  className,
  ahead = 1.5,
  behind = 3,
}: {
  children: React.ReactNode
  className?: string
  ahead?: number
  behind?: number
}) {
  const ref = React.useRef<HTMLDivElement>(null)
  const [live, setLive] = React.useState(false)

  React.useEffect(() => {
    const el = ref.current
    if (!el) return
    const vh = window.innerHeight
    const mount = new IntersectionObserver(([e]) => e.isIntersecting && setLive(true), {
      rootMargin: `${Math.round(vh * ahead)}px 0px`,
    })
    const keep = new IntersectionObserver(([e]) => !e.isIntersecting && setLive(false), {
      rootMargin: `${Math.round(vh * behind)}px 0px`,
    })
    mount.observe(el)
    keep.observe(el)
    return () => {
      mount.disconnect()
      keep.disconnect()
    }
  }, [ahead, behind])

  return (
    <div ref={ref} className={className}>
      {live ? children : null}
    </div>
  )
}
