"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { FadeIn } from "@/components/fade-in";
import { useEffect, useState, useCallback } from "react";

const rotatingPhrases = [
  "Business Systems.",
  "AI Automation.",
  "Custom Software.",
  "CRM Integrations.",
  "Workflow Engines.",
];

const stats = [
  { value: "50+", label: "Projects" },
  { value: "99%", label: "Satisfaction" },
  { value: "24/7", label: "Support" },
  { value: "3x", label: "Faster" },
];

function useTypewriter(phrases: string[], typingSpeed = 80, deletingSpeed = 40, pauseDuration = 2000) {
  const [displayText, setDisplayText] = useState("");
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  const tick = useCallback(() => {
    const currentPhrase = phrases[phraseIndex];

    if (!isDeleting) {
      setDisplayText(currentPhrase.substring(0, displayText.length + 1));
      if (displayText.length + 1 === currentPhrase.length) {
        setTimeout(() => setIsDeleting(true), pauseDuration);
        return;
      }
    } else {
      setDisplayText(currentPhrase.substring(0, displayText.length - 1));
      if (displayText.length - 1 === 0) {
        setIsDeleting(false);
        setPhraseIndex((prev) => (prev + 1) % phrases.length);
        return;
      }
    }
  }, [displayText, isDeleting, phraseIndex, phrases, pauseDuration]);

  useEffect(() => {
    const speed = isDeleting ? deletingSpeed : typingSpeed;
    const timer = setTimeout(tick, speed);
    return () => clearTimeout(timer);
  }, [tick, isDeleting, deletingSpeed, typingSpeed]);

  return displayText;
}

/* ---------- Floating visual blocks ---------- */

function CodeBlock() {
  return (
    <div className="rounded-xl border border-border/40 bg-card/80 p-4 shadow-2xl shadow-primary/10 backdrop-blur-sm">
      <div className="mb-3 flex items-center gap-1.5">
        <div className="h-2.5 w-2.5 rounded-full bg-destructive/60" />
        <div className="h-2.5 w-2.5 rounded-full bg-yellow-500/60" />
        <div className="h-2.5 w-2.5 rounded-full bg-green-500/60" />
        <span className="ml-2 text-[10px] font-mono text-foreground/30">system.config.ts</span>
      </div>
      <pre className="font-mono text-[11px] leading-relaxed">
        <span className="text-primary/80">const</span>{" "}
        <span className="text-accent">pipeline</span>{" "}
        <span className="text-foreground/40">=</span> {"{\n"}
        {"  "}
        <span className="text-foreground/50">client:</span>{" "}
        <span className="text-green-400/80">{'"Enterprise US"'}</span>,{"\n"}
        {"  "}
        <span className="text-foreground/50">stack:</span>{" "}
        <span className="text-foreground/40">{"["}</span>
        <span className="text-green-400/80">{'"Odoo"'}</span>
        <span className="text-foreground/40">, </span>
        <span className="text-green-400/80">{'"AI"'}</span>
        <span className="text-foreground/40">{"]"}</span>,{"\n"}
        {"  "}
        <span className="text-foreground/50">status:</span>{" "}
        <span className="text-green-400/80">{'"DEPLOYED ✓"'}</span>,{"\n"}
        {"  "}
        <span className="text-foreground/50">uptime:</span>{" "}
        <span className="text-green-400/80">{'"99.9%"'}</span>{"\n"}
        {"};"}
      </pre>
    </div>
  );
}

function TaskBoard() {
  return (
    <div className="rounded-xl border border-border/40 bg-card/80 p-4 shadow-2xl shadow-accent/10 backdrop-blur-sm">
      <div className="mb-3 flex items-center justify-between">
        <span className="text-[11px] font-semibold text-foreground/70">Sprint Board</span>
        <span className="rounded-full bg-accent/15 px-2 py-0.5 text-[9px] font-medium text-accent">Active</span>
      </div>
      <div className="space-y-2">
        {[
          { task: "CRM Integration", status: "done", color: "bg-green-500" },
          { task: "AI Agent Setup", status: "progress", color: "bg-primary" },
          { task: "Portal Dashboard", status: "todo", color: "bg-foreground/20" },
        ].map((item) => (
          <div key={item.task} className="flex items-center gap-2 rounded-lg bg-secondary/50 px-3 py-1.5">
            <div className={`h-1.5 w-1.5 rounded-full ${item.color}`} />
            <span className="flex-1 text-[10px] text-foreground/60">{item.task}</span>
            {item.status === "done" && <span className="text-[9px] text-green-400">Done</span>}
            {item.status === "progress" && (
              <div className="h-1 w-10 overflow-hidden rounded-full bg-secondary">
                <div className="h-full w-3/5 rounded-full bg-primary" />
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

function MindMap() {
  return (
    <div className="rounded-xl border border-border/40 bg-card/80 p-4 shadow-2xl shadow-purple-500/10 backdrop-blur-sm">
      <div className="mb-3 text-[11px] font-semibold text-foreground/70">System Architecture</div>
      <div className="relative flex flex-col items-center gap-1">
        <div className="rounded-lg bg-primary/20 px-3 py-1 text-[10px] font-medium text-primary">Business Core</div>
        <div className="h-3 w-px bg-border/60" />
        <div className="flex gap-3">
          {[
            { label: "CRM", bg: "bg-accent/15", text: "text-accent" },
            { label: "Billing", bg: "bg-green-500/15", text: "text-green-400" },
            { label: "Ops", bg: "bg-primary/15", text: "text-primary" },
          ].map((node) => (
            <div key={node.label} className="flex flex-col items-center gap-1">
              <div className="h-2 w-px bg-border/60" />
              <div className={`rounded-md ${node.bg} px-2 py-0.5 text-[9px] font-medium ${node.text}`}>
                {node.label}
              </div>
            </div>
          ))}
        </div>
        <div className="mt-1 flex gap-2">
          {["API", "Webhooks", "AI"].map((tag) => (
            <span key={tag} className="rounded bg-secondary/60 px-1.5 py-0.5 text-[8px] text-foreground/40">{tag}</span>
          ))}
        </div>
      </div>
    </div>
  );
}

function MetricsCard() {
  return (
    <div className="rounded-xl border border-border/40 bg-card/80 p-4 shadow-2xl shadow-green-500/10 backdrop-blur-sm">
      <div className="mb-2 flex items-center justify-between">
        <span className="text-[11px] font-semibold text-foreground/70">Live Metrics</span>
        <div className="flex items-center gap-1">
          <div className="h-1.5 w-1.5 animate-pulse rounded-full bg-green-500" />
          <span className="text-[9px] text-green-400">Live</span>
        </div>
      </div>
      <div className="space-y-2">
        {[
          { label: "Performance", value: 94, color: "bg-accent" },
          { label: "SEO", value: 98, color: "bg-green-500" },
          { label: "Speed", value: 96, color: "bg-primary" },
        ].map((metric) => (
          <div key={metric.label} className="flex items-center gap-2">
            <span className="w-16 text-[9px] text-foreground/40">{metric.label}</span>
            <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-secondary">
              <div
                className={`h-full rounded-full ${metric.color}`}
                style={{ width: `${metric.value}%` }}
              />
            </div>
            <span className="text-[9px] font-medium text-foreground/60">{metric.value}%</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---------- Main Hero ---------- */

export function HeroSection() {
  const typedText = useTypewriter(rotatingPhrases);

  return (
    <section className="relative overflow-hidden pt-32 pb-20 lg:pt-40 lg:pb-28">
      {/* Background Effects - brighter */}
      <div className="pointer-events-none absolute inset-0">
        <div className="grid-pattern absolute inset-0" />
        <div className="absolute top-10 left-[15%] h-[600px] w-[600px] rounded-full bg-primary/25 blur-[180px]" />
        <div className="absolute right-[10%] top-[20%] h-[500px] w-[500px] rounded-full bg-accent/20 blur-[160px]" />
        <div className="absolute bottom-0 left-[40%] h-[400px] w-[400px] rounded-full bg-chart-3/15 blur-[140px]" />
        <div className="vignette absolute inset-0" />
      </div>

      <div className="relative mx-auto max-w-7xl px-6">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* LEFT -- Text Content */}
          <div>
            <FadeIn>
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5">
                <div className="h-1.5 w-1.5 animate-pulse rounded-full bg-green-500" />
                <span className="text-xs font-medium uppercase tracking-wider text-primary">
                  Available for Projects -- 2026
                </span>
              </div>
            </FadeIn>

            <FadeIn delay={100}>
              <h1 className="text-4xl font-bold leading-[1.08] tracking-tight text-foreground md:text-5xl lg:text-6xl">
                We Engineer{" "}
                <span className="gradient-text-bright block">
                  {typedText}
                  <span className="animate-pulse text-primary">|</span>
                </span>
              </h1>
            </FadeIn>

            <FadeIn delay={200}>
              <p className="mt-6 max-w-lg text-base leading-relaxed text-foreground/55 md:text-lg">
                Syntheco builds high-performance business systems, AI automation,
                and custom software for ambitious companies. Engineered for
                scale, built to last.
              </p>
            </FadeIn>

            <FadeIn delay={300}>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  href="/assessment"
                  className="group inline-flex items-center gap-2 rounded-xl bg-primary px-7 py-3.5 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/25 transition-all hover:bg-primary/90 hover:shadow-xl hover:shadow-primary/30"
                >
                  Get an Assessment
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </Link>
                <Link
                  href="/work"
                  className="inline-flex items-center gap-2 rounded-xl border border-border/50 bg-card/50 px-6 py-3.5 text-sm font-medium text-foreground/80 transition-all hover:border-primary/30 hover:text-foreground"
                >
                  Explore Work
                </Link>
              </div>
            </FadeIn>

            {/* Stats Row with gradient numbers */}
            <FadeIn delay={400}>
              <div className="mt-12 flex flex-wrap gap-8">
                {stats.map((stat) => (
                  <div key={stat.label}>
                    <div className="gradient-text-bright text-3xl font-bold md:text-4xl">{stat.value}</div>
                    <div className="mt-0.5 text-[10px] font-medium uppercase tracking-[0.2em] text-foreground/35">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            </FadeIn>
          </div>

          {/* RIGHT -- Floating Visual Cards */}
          <div className="relative hidden lg:block">
            <div className="relative h-[540px]">
              {/* Code Block - top left */}
              <FadeIn delay={200} className="absolute top-0 left-0 z-10 w-[260px]">
                <CodeBlock />
              </FadeIn>

              {/* Task Board - top right */}
              <FadeIn delay={350} className="absolute top-4 right-0 z-20 w-[220px]">
                <TaskBoard />
              </FadeIn>

              {/* Mind Map - center */}
              <FadeIn delay={500} className="absolute top-[200px] left-[60px] z-30 w-[240px]">
                <MindMap />
              </FadeIn>

              {/* Metrics - bottom right */}
              <FadeIn delay={650} className="absolute bottom-[40px] right-[10px] z-20 w-[240px]">
                <MetricsCard />
              </FadeIn>

              {/* Decorative connection lines */}
              <svg className="absolute inset-0 h-full w-full" xmlns="http://www.w3.org/2000/svg">
                <defs>
                  <linearGradient id="line-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" style={{ stopColor: 'oklch(0.72 0.15 195)', stopOpacity: 0.3 }} />
                    <stop offset="100%" style={{ stopColor: 'oklch(0.58 0.23 290)', stopOpacity: 0.1 }} />
                  </linearGradient>
                </defs>
                <line x1="130" y1="120" x2="180" y2="210" stroke="url(#line-grad)" strokeWidth="1" strokeDasharray="4 4" />
                <line x1="270" y1="150" x2="300" y2="210" stroke="url(#line-grad)" strokeWidth="1" strokeDasharray="4 4" />
                <line x1="200" y1="340" x2="320" y2="380" stroke="url(#line-grad)" strokeWidth="1" strokeDasharray="4 4" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
