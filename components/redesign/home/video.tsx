'use client'

import { useEffect, useRef, useState } from 'react'
import MuxPlayer, { type MuxPlayerProps } from '@mux/mux-player-react'
import { Play } from 'lucide-react'
import { Reveal } from '@/components/redesign/motion'

const PLAYBACK_ID = '02US7f7KvjI00O9mdLK3u9WkSWLib3YLzp8gInDJQdaOw'
const POSTER = `https://image.mux.com/${PLAYBACK_ID}/thumbnail.webp?width=1920&time=2`

/** Fired by the hero's "Watch the overview" button. */
export const PLAY_VIDEO_EVENT = 'rd:play-video'

/**
 * The player box: a muted preview loops until someone taps it, then the same
 * video plays inline with sound and controls.
 */
export function VideoFrame({ compact = false }: { compact?: boolean }) {
  const boxRef = useRef<HTMLDivElement>(null)
  const [near, setNear] = useState(false) // load the muted preview only when it's close to view
  const [playing, setPlaying] = useState(false)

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

  useEffect(() => {
    const onPlay = () => {
      const el = boxRef.current
      if (!el || el.offsetParent === null) return // this copy is hidden at this breakpoint
      el.scrollIntoView({ behavior: 'smooth', block: 'center' })
      setPlaying(true)
    }
    window.addEventListener(PLAY_VIDEO_EVENT, onPlay)
    return () => window.removeEventListener(PLAY_VIDEO_EVENT, onPlay)
  }, [])

  return (
    <div ref={boxRef}>
    <div
      className={`relative aspect-video overflow-hidden ${compact ? 'rounded-[18px]' : 'rounded-[24px]'}`}
      style={{ background: '#08060f', boxShadow: '0 0 0 1px var(--rd-line-dark), 0 40px 120px -40px rgba(124, 58, 237, 0.45)' }}
    >
      {playing ? (
        <MuxPlayer
          key="full"
          playbackId={PLAYBACK_ID}
          streamType="on-demand"
          autoPlay
          accentColor="#7c3aed"
          poster={POSTER}
          metadata={{ video_title: 'Syntecho overview' }}
          style={{ width: '100%', height: '100%', aspectRatio: '16 / 9' }}
        />
      ) : (
        <button
          type="button"
          onClick={() => setPlaying(true)}
          aria-label="Play the Syntecho video with sound"
          className="group absolute inset-0 block h-full w-full cursor-pointer text-left"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={POSTER} alt="" className="absolute inset-0 h-full w-full object-cover" />
          {near && (
            <MuxPlayer
              key="preview"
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
                  width: '100%',
                  height: '100%',
                } as MuxPlayerProps['style']
              }
            />
          )}
          <span
            className="absolute inset-0 transition-opacity duration-700 [transition-timing-function:var(--rd-ease)] group-hover:opacity-70"
            style={{ background: 'linear-gradient(180deg, rgba(13,11,26,0.1) 30%, rgba(13,11,26,0.85) 100%)' }}
          />
          <span className="absolute inset-0 grid place-items-center">
            <span className="rd-play grid h-20 w-20 place-items-center rounded-full md:h-24 md:w-24">
              <Play className="ml-1 h-7 w-7 fill-white text-white md:h-8 md:w-8" />
            </span>
          </span>
          <span className="absolute inset-x-5 bottom-5 flex items-end justify-between gap-4 md:inset-x-8 md:bottom-7">
            <span className="text-[15px] font-medium text-white md:text-[17px]">Watch with sound</span>
            <span className="hidden font-mono text-[13px] sm:inline" style={{ color: 'var(--rd-on-dark-2)' }}>
              Preview playing muted
            </span>
          </span>
        </button>
      )}
    </div>
    </div>
  )
}

export function RdVideo() {
  return (
    <section id="watch" className="rd-dark hidden pb-32 lg:block">
      <div className="rd-container flex flex-col gap-12">
        <div className="grid grid-cols-[1.1fr_1fr] items-end gap-16">
          <Reveal from="left" className="flex flex-col gap-5">
            <span className="rd-kicker">
              <span className="rd-shard" aria-hidden="true" />
              In action
            </span>
            <h2 className="rd-h2 text-white">From scattered tools to one connected business</h2>
          </Reveal>
          <Reveal from="right">
            <p className="rd-lead" style={{ color: 'var(--rd-on-dark-2)' }}>
              How we rebuild the systems behind a company, and a word from Marc LoPresti, CEO of Market Rebellion,
              on working with us.
            </p>
          </Reveal>
        </div>

        <Reveal from="scale">
          <VideoFrame />
        </Reveal>
      </div>
    </section>
  )
}
