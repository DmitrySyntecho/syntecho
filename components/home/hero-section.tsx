"use client";

import { ArrowRight, CheckCircle2, Play, X } from "lucide-react";
import { FadeIn } from "@/components/fade-in";
import { useEffect, useState } from "react";
import MuxPlayer, { type MuxPlayerProps } from "@mux/mux-player-react";
import { QuoteFormModal } from "@/components/quote-form-modal";

const MUX_PLAYBACK_ID = "02US7f7KvjI00O9mdLK3u9WkSWLib3YLzp8gInDJQdaOw";
const POSTER = `https://image.mux.com/${MUX_PLAYBACK_ID}/thumbnail.webp?width=1920&time=2`;

const stats = [
  { value: "50+", label: "Projects" },
  { value: "99%", label: "Satisfaction" },
  { value: "24/7", label: "Support" },
  { value: "3x", label: "Faster" },
];

/* ---------- Animation hooks ---------- */

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const m = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(m.matches);
    const handler = () => setReduced(m.matches);
    m.addEventListener("change", handler);
    return () => m.removeEventListener("change", handler);
  }, []);
  return reduced;
}

/** Count from 0 → target with easeOut. */
function useCountUp(target: number, duration = 1400, startDelay = 400) {
  const [val, setVal] = useState(0);
  const reduced = usePrefersReducedMotion();
  useEffect(() => {
    if (reduced) {
      setVal(target);
      return;
    }
    let raf = 0;
    let startTime = 0;
    const step = (t: number) => {
      if (!startTime) startTime = t;
      const p = Math.min((t - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setVal(Math.round(eased * target));
      if (p < 1) raf = requestAnimationFrame(step);
    };
    const timer = window.setTimeout(() => {
      raf = requestAnimationFrame(step);
    }, startDelay);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(timer);
    };
  }, [target, duration, startDelay, reduced]);
  return val;
}

function StatCounter({ value, label }: { value: string; label: string }) {
  const match = value.match(/^(\d+)(.*)$/);
  const target = match ? parseInt(match[1], 10) : 0;
  const suffix = match ? match[2] : value;
  const shown = useCountUp(target);
  return (
    <div>
      <div className="gradient-text-bright text-2xl font-bold md:text-3xl tabular-nums">
        {match ? `${shown}${suffix}` : value}
      </div>
      <div className="mt-0.5 text-[9px] font-medium uppercase tracking-[0.2em] text-white/45">
        {label}
      </div>
    </div>
  );
}

/* ---------- Fullscreen video modal ---------- */

function VideoModal({ onClose }: { onClose: () => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Video player"
      onClick={onClose}
    >
      <button
        type="button"
        aria-label="Close video"
        onClick={onClose}
        className="absolute right-5 top-5 flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
      >
        <X className="h-5 w-5" />
      </button>
      <div className="w-full max-w-5xl" onClick={(e) => e.stopPropagation()}>
        <MuxPlayer
          playbackId={MUX_PLAYBACK_ID}
          streamType="on-demand"
          autoPlay
          accentColor="#7c3aed"
          poster={POSTER}
          className="overflow-hidden rounded-xl"
          style={{ width: "100%", aspectRatio: "16 / 9" }}
        />
      </div>
    </div>
  );
}

/* ---------- Main Hero ---------- */

export function HeroSection() {
  const [modalOpen, setModalOpen] = useState(false);
  const [videoOpen, setVideoOpen] = useState(false);
  const reduced = usePrefersReducedMotion();

  return (
    <section className="relative flex min-h-[88vh] items-center overflow-hidden">
      {/* Background video */}
      <div className="absolute inset-0" aria-hidden="true">
        <MuxPlayer
          playbackId={MUX_PLAYBACK_ID}
          streamType="on-demand"
          autoPlay={reduced ? false : "muted"}
          loop
          muted
          poster={POSTER}
          className="pointer-events-none h-full w-full"
          style={
            {
              "--controls": "none",
              "--media-object-fit": "cover",
              "--media-object-position": "center",
              width: "100%",
              height: "100%",
            } as MuxPlayerProps["style"]
          }
        />
        {/* Dark overlay for legibility */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/65 to-black/35" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/30" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 pt-24 pb-12 lg:pt-28">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-12">
          {/* LEFT — Text */}
          <div>
            <FadeIn>
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 backdrop-blur-sm">
                <div className="h-1.5 w-1.5 animate-pulse rounded-full bg-green-400" />
                <span className="text-[11px] font-medium uppercase tracking-wider text-white/90">
                  Custom Software • AI Automation • ERP Solutions • Integrations
                </span>
              </div>
            </FadeIn>

            <FadeIn delay={100}>
              <h1 className="text-3xl font-bold leading-[1.1] tracking-tight text-balance text-white sm:text-4xl lg:text-5xl xl:text-[3.2rem]">
                Software Development Company in United States Built for Business Growth
              </h1>
            </FadeIn>

            <FadeIn delay={200}>
              <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/75">
                We design and implement systems that automate operations, connect your tools, and give you full control over your business.
              </p>
            </FadeIn>

            <FadeIn delay={260}>
              <ul className="mt-5 space-y-2.5">
                {[
                  'Custom software built for your exact workflows',
                  'AI automation that eliminates repetitive manual tasks',
                  'ERP & CRM integrations that connect all your tools',
                  'Systems designed to scale as your business grows',
                ].map((item) => (
                  <li key={item} className="flex items-center gap-2.5 text-sm text-white/80">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-primary" />
                    {item}
                  </li>
                ))}
              </ul>
            </FadeIn>

            <FadeIn delay={340}>
              <div className="mt-8">
                <button
                  onClick={() => setModalOpen(true)}
                  className="btn-primary group gap-2 cta-attention"
                >
                  Get a Free Consultation
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </button>
                <p className="mt-2 text-sm text-white/55">No credit card. 30-min call. Get a custom roadmap.</p>
              </div>
            </FadeIn>

            <FadeIn delay={400}>
              <div className="mt-8 flex flex-wrap gap-6">
                {stats.map((stat) => (
                  <StatCounter key={stat.label} value={stat.value} label={stat.label} />
                ))}
              </div>
            </FadeIn>
          </div>

          {/* RIGHT — Play button */}
          <div className="hidden justify-center lg:flex">
            <button
              type="button"
              onClick={() => setVideoOpen(true)}
              aria-label="Play video"
              className="group relative flex h-24 w-24 items-center justify-center rounded-full bg-white/15 backdrop-blur-md transition-all hover:scale-105 hover:bg-white/25"
            >
              <span className="absolute inset-0 rounded-full ring-1 ring-white/40" />
              {!reduced && (
                <span className="absolute inset-0 animate-ping rounded-full bg-white/20" style={{ animationDuration: "2.5s" }} />
              )}
              <Play className="h-9 w-9 translate-x-0.5 fill-white text-white transition-transform group-hover:scale-110" />
            </button>
          </div>
        </div>
      </div>

      {videoOpen && <VideoModal onClose={() => setVideoOpen(false)} />}
      <QuoteFormModal isOpen={modalOpen} onClose={() => setModalOpen(false)} />
    </section>
  );
}
