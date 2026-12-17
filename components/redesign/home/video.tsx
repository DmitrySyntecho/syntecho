'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import MuxPlayer, { type MuxPlayerProps } from '@mux/mux-player-react'
import { Play, Volume2, X } from 'lucide-react'

const PLAYBACK_ID = '02US7f7KvjI00O9mdLK3u9WkSWLib3YLzp8gInDJQdaOw'
const POSTER = `https://image.mux.com/${PLAYBACK_ID}/thumbnail.webp?width=1920&time=2`
const SHEET_MS = 750 // keep in sync with .rd-sheet transition

/**
 * Full-screen player that rolls up from the bottom edge. Rendered into <body>
 * so no transformed ancestor (the hero's entrance animation) can trap it.
 */
function VideoSheet({ onClosed }: { onClosed: () => void }) {
  const [shown, setShown] = useState(false)
  const closeRef = useRef<HTMLButtonElement>(null)

  const close = useCallback(() => {
    setShown(false)
    window.setTimeout(onClosed, SHEET_MS)
  }, [onClosed])

  useEffect(() => {
    // two frames so the closed state paints first and the roll-up animates
    const r = requestAnimationFrame(() => requestAnimationFrame(() => setShown(true)))
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && close()
    document.addEventListener('keydown', onKey)
    closeRef.current?.focus({ preventScroll: true })
    return () => {
      cancelAnimationFrame(r)
      document.body.style.overflow = prev
      document.removeEventListener('keydown', onKey)
    }
  }, [close])

  return createPortal(
    <div className="rd-sheet-root fixed inset-0 z-[200]" data-shown={shown || undefined} role="dialog" aria-modal="true" aria-label="Syntecho video">
      <div className="rd-sheet-backdrop absolute inset-0" onClick={close} />
      <div className="rd-sheet absolute inset-0 flex flex-col">
        <div className="flex items-center justify-between gap-4 px-5 pt-5 md:px-8 md:pt-6">
          <span className="rd-kicker">
            <span className="rd-shard" aria-hidden="true" />
            Syntecho in a few minutes
          </span>
          <button
            ref={closeRef}
            type="button"
            onClick={close}
            aria-label="Close video"
            className="grid h-12 w-12 place-items-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a78bfa]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
        <div className="flex flex-1 items-center justify-center p-4 md:p-8" onClick={close}>
          <div
            className="w-full overflow-hidden rounded-[20px]"
            style={{ maxWidth: 'min(100%, calc((100vh - 140px) * 16 / 9))', background: '#000' }}
            onClick={(e) => e.stopPropagation()}
          >
            <MuxPlayer
              playbackId={PLAYBACK_ID}
              streamType="on-demand"
              autoPlay
              accentColor="#7c3aed"
              poster={POSTER}
              metadata={{ video_title: 'Syntecho overview' }}
              style={{ width: '100%', aspectRatio: '16 / 9', display: 'block' }}
            />
          </div>
        </div>
      </div>
    </div>,
    document.body,
  )
}

/**
 * The preview box: loops muted on its own; a click opens the full-screen
 * sheet with sound.
 */
export function VideoFrame({ compact = false }: { compact?: boolean }) {
  const boxRef = useRef<HTMLDivElement>(null)
  const [near, setNear] = useState(false) // load the muted preview only when it's close to view
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const el = boxRef.current
    if (!el) return
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setNear(true)
          io.disconnect()
        }
      },
      { rootMargin: '400px 0px' },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <div ref={boxRef}>
      <div
        className={`relative aspect-video overflow-hidden ${compact ? 'rounded-[18px]' : 'rounded-[24px]'}`}
        style={{ background: '#08060f', boxShadow: '0 0 0 1px rgba(13,11,26,0.08), 0 40px 100px -40px rgba(45, 22, 110, 0.55)' }}
      >
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Play the Syntecho video with sound"
          aria-haspopup="dialog"
          className="group absolute inset-0 block h-full w-full cursor-pointer text-left"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={POSTER} alt="" className="absolute inset-0 h-full w-full object-cover" />
          {near && (
            <MuxPlayer
              playbackId={PLAYBACK_ID}
              streamType="on-demand"
              autoPlay="muted"
              muted
              loop
              poster={POSTER}
              className="pointer-events-none absolute inset-0"
              style={
                {
                  '--controls': 'none',
                  '--media-object-fit': 'cover',
                  '--media-background-color': 'transparent',
                  background: 'transparent',
                  width: '100%',
                  height: '100%',
                } as MuxPlayerProps['style']
              }
            />
          )}
          <span
            className="absolute inset-0"
            style={{ background: 'linear-gradient(180deg, rgba(13,11,26,0) 55%, rgba(13,11,26,0.75) 100%)' }}
          />
          <span className="absolute inset-0 grid place-items-center opacity-0 transition-opacity duration-500 group-hover:opacity-100">
            <span className="grid h-16 w-16 place-items-center rounded-full bg-white/15 backdrop-blur-md">
              <Play className="ml-0.5 h-6 w-6 fill-white text-white" />
            </span>
          </span>
          <span className="absolute bottom-4 left-4 inline-flex items-center gap-2 rounded-full bg-white/12 py-2 pl-3 pr-4 text-[13px] font-medium text-white backdrop-blur-md transition-colors group-hover:bg-[#7c3aed] md:bottom-5 md:left-5">
            <Volume2 className="h-4 w-4" />
            Watch with sound
          </span>
        </button>
      </div>
      {open && <VideoSheet onClosed={() => setOpen(false)} />}
    </div>
  )
}
