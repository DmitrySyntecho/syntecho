import { Reveal } from '@/components/redesign/motion'
import { VideoFrame } from '@/components/redesign/home/video'

/** Second block of the homepage: the company video, big, muted preview; click opens the full-screen sheet. */
export function RdVideoBlock() {
  return (
    <section className="rd-white py-20 md:py-28">
      <div className="rd-container grid items-center gap-10 lg:grid-cols-[minmax(0,0.75fr)_minmax(0,1.25fr)] lg:gap-16">
        <Reveal from="left" className="flex flex-col gap-5">
          <span className="rd-kicker">
            <span className="rd-shard" aria-hidden="true" />
            Video
          </span>
          <h2 className="rd-h2">Syntecho in a few minutes</h2>
          <p className="rd-lead" style={{ color: 'var(--rd-text-2)' }}>
            Our story in a few minutes, with a word from Marc LoPresti, CEO of Market Rebellion.
          </p>
        </Reveal>
        <Reveal from="right">
          <VideoFrame />
        </Reveal>
      </div>
    </section>
  )
}
