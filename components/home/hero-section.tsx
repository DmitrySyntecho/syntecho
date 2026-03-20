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

/* ---------- Floating visual blocks (compact) ---------- */

function CodeBlock() {
  return (
    <div className="rounded-xl border border-border/40 bg-card/80 p-3 shadow-2xl shadow-primary/10 backdrop-blur-sm">
      <div className="mb-2 flex items-center gap-1.5">
        <div className="h-2 w-2 rounded-full bg-destructive/60" />
        <div className="h-2 w-2 rounded-full bg-yellow-500/60" />
        <div className="h-2 w-2 rounded-full bg-green-500/60" />
        <span className="ml-2 text-[9px] font-mono text-foreground/30">system.config.ts</span>
      </div>
      <pre className="font-mono text-[10px] leading-relaxed">
        <span className="text-primary/80">const</span>{" "}
        <span className="text-accent">pipeline</span>{" "}
        <span className="text-foreground/40">=</span> {"{\n"}
        {"  "}
        <span className="text-foreground/50">client:</span>{" "}
        <span className="text-green-400/80">{'"Enterprise"'}</span>,{"\n"}
        {"  "}
        <span className="text-foreground/50">stack:</span>{" "}
        <span className="text-foreground/40">{"["}</span>
        <span className="text-green-400/80">{'"Odoo"'}</span>
        <span className="text-foreground/40">, </span>
        <span className="text-green-400/80">{'"AI"'}</span>
        <span className="text-foreground/40">{"]"}</span>,{"\n"}
        {"  "}
        <span className="text-foreground/50">status:</span>{" "}
        <span className="text-green-400/80">{'"DEPLOYED"'}</span>,{"\n"}
        {"};"}
      </pre>
    </div>
  );
}

function TaskBoard() {
  return (
    <div className="rounded-xl border border-border/40 bg-card/80 p-3 shadow-2xl shadow-accent/10 backdrop-blur-sm">
      <div className="mb-2 flex items-center justify-between">
        <span className="text-[10px] font-semibold text-foreground/70">Sprint Board</span>
        <span className="rounded-full bg-accent/15 px-1.5 py-0.5 text-[8px] font-medium text-accent">Active</span>
      </div>
      <div className="space-y-1.5">
        {[
          { task: "CRM Integration", color: "bg-green-500" },
          { task: "AI Agent Setup", color: "bg-primary" },
          { task: "Portal Dashboard", color: "bg-foreground/20" },
        ].map((item) => (
          <div key={item.task} className="flex items-center gap-2 rounded-lg bg-secondary/50 px-2.5 py-1">
            <div className={`h-1.5 w-1.5 rounded-full ${item.color}`} />
            <span className="text-[9px] text-foreground/60">{item.task}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function MindMap() {
  return (
    <div className="rounded-xl border border-border/40 bg-card/80 p-3 shadow-2xl shadow-purple-500/10 backdrop-blur-sm">
      <div className="mb-2 text-[10px] font-semibold text-foreground/70">System Architecture</div>
      <div className="flex flex-col items-center gap-1">
        <div className="rounded-lg bg-primary/20 px-2.5 py-0.5 text-[9px] font-medium text-primary">Business Core</div>
        <div className="h-2 w-px bg-border/60" />
        <div className="flex gap-2">
          {[
            { label: "CRM", bg: "bg-accent/15", text: "text-accent" },
            { label: "Billing", bg: "bg-green-500/15", text: "text-green-400" },
            { label: "Ops", bg: "bg-primary/15", text: "text-primary" },
          ].map((node) => (
            <div key={node.label} className="flex flex-col items-center gap-0.5">
              <div className="h-1.5 w-px bg-border/60" />
              <div className={`rounded-md ${node.bg} px-1.5 py-0.5 text-[8px] font-medium ${node.text}`}>
                {node.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function MetricsCard() {
  return (
    <div className="rounded-xl border border-border/40 bg-card/80 p-3 shadow-2xl shadow-green-500/10 backdrop-blur-sm">
      <div className="mb-2 flex items-center justify-between">
        <span className="text-[10px] font-semibold text-foreground/70">Live Metrics</span>
        <div className="flex items-center gap-1">
          <div className="h-1.5 w-1.5 animate-pulse rounded-full bg-green-500" />
          <span className="text-[8px] text-green-400">Live</span>
        </div>
      </div>
      <div className="space-y-1.5">
        {[
          { label: "Perf", value: 94, color: "bg-accent" },
          { label: "SEO", value: 98, color: "bg-green-500" },
          { label: "Speed", value: 96, color: "bg-primary" },
        ].map((metric) => (
          <div key={metric.label} className="flex items-center gap-2">
            <span className="w-8 text-[8px] text-foreground/40">{metric.label}</span>
            <div className="h-1 flex-1 overflow-hidden rounded-full bg-secondary">
              <div className={`h-full rounded-full ${metric.color}`} style={{ width: `${metric.value}%` }} />
            </div>
            <span className="text-[8px] font-medium text-foreground/60">{metric.value}%</span>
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
    <section className="relative overflow-hidden pt-24 pb-10 lg:pt-28 lg:pb-14">
      {/* Radial gradient spotlight (center bloom) */}
      <div className="pointer-events-none absolute inset-0">
        <div className="grid-pattern absolute inset-0" />
        {/* Primary spotlight - center bloom */}
        <div
          className="absolute inset-0"
          style={{
            background: 'radial-gradient(ellipse 70% 50% at 50% 40%, oklch(0.58 0.23 290 / 0.2) 0%, transparent 70%)',
          }}
        />
        {/* Secondary accent glow */}
        <div
          className="absolute inset-0"
          style={{
            background: 'radial-gradient(ellipse 50% 40% at 60% 35%, oklch(0.72 0.15 195 / 0.12) 0%, transparent 60%)',
          }}
        />
        {/* Tertiary warm accent */}
        <div
          className="absolute inset-0"
          style={{
            background: 'radial-gradient(ellipse 40% 35% at 40% 50%, oklch(0.65 0.2 310 / 0.08) 0%, transparent 55%)',
          }}
        />
      </div>

      <div className="relative mx-auto max-w-7xl px-6">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-12">
          {/* LEFT -- Text Content */}
          <div>
            <FadeIn>
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3 py-1">
                <div className="h-1.5 w-1.5 animate-pulse rounded-full bg-green-500" />
                <span className="text-[11px] font-medium uppercase tracking-wider text-primary">
                  Custom Software • AI Automation • ERP Solutions • Integrations
                </span>
              </div>
            </FadeIn>

            <FadeIn delay={100}>
              <h1 className="text-3xl font-bold leading-[1.1] tracking-tight text-foreground sm:text-4xl lg:text-5xl xl:text-[3.4rem]">
                Custom Software Development Company
              </h1>
            </FadeIn>

            <FadeIn delay={200}>
              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-foreground/70">
                We design, build, and automate the systems that run your business — from sales and operations to AI-driven workflows.
              </p>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-foreground/60">
                Most companies don't need more tools.
                <br />
                They need systems that actually work together.
              </p>
              <p className="mt-4 max-w-2xl text-sm leading-relaxed text-foreground/55">
                We build custom software, automation, and integrations that eliminate manual work, increase visibility, and scale operations.
              </p>
            </FadeIn>

            <FadeIn delay={300}>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Link
                  href="/tools/ai-readiness-assessment"
                  className="group inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/25 transition-all hover:bg-primary/90 hover:shadow-xl hover:shadow-primary/30"
                >
                  Get a Free System Assessment
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </Link>
                <Link
                  href="/how-we-work"
                  className="inline-flex items-center gap-2 rounded-xl border border-border/50 bg-card/50 px-6 py-3 text-sm font-medium text-foreground/80 transition-all hover:border-primary/30 hover:text-foreground"
                >
                  See How It Works
                </Link>
              </div>
            </FadeIn>

            <FadeIn delay={200}>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-foreground/55 md:text-base">
                We build custom software, AI automation systems, and scalable business infrastructure for growing companies.
              </p>
            </FadeIn>

            <FadeIn delay={300}>
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <Link
                  href="/tools/ai-readiness-assessment"
                  className="group inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/25 transition-all hover:bg-primary/90 hover:shadow-xl hover:shadow-primary/30"
                >
                  Start Your Project Assessment
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </Link>
                <Link
                  href="/solutions"
                  className="inline-flex items-center gap-2 rounded-xl border border-border/50 bg-card/50 px-5 py-3 text-sm font-medium text-foreground/80 transition-all hover:border-primary/30 hover:text-foreground"
                >
                  Explore Solutions
                </Link>
              </div>
            </FadeIn>

            {/* Stats Row */}
            <FadeIn delay={400}>
              <div className="mt-8 flex flex-wrap gap-6">
                {stats.map((stat) => (
                  <div key={stat.label}>
                    <div className="gradient-text-bright text-2xl font-bold md:text-3xl">{stat.value}</div>
                    <div className="mt-0.5 text-[9px] font-medium uppercase tracking-[0.2em] text-foreground/35">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            </FadeIn>
          </div>

          {/* RIGHT -- Floating Visual Cards */}
          <div className="relative hidden lg:block">
            <div className="relative h-[380px]">
              {/* Code Block - top left */}
              <FadeIn delay={200} className="absolute top-0 left-0 z-10 w-[230px]">
                <CodeBlock />
              </FadeIn>

              {/* Task Board - top right */}
              <FadeIn delay={350} className="absolute top-2 right-0 z-20 w-[190px]">
                <TaskBoard />
              </FadeIn>

              {/* Mind Map - center left */}
              <FadeIn delay={500} className="absolute top-[155px] left-[50px] z-30 w-[200px]">
                <MindMap />
              </FadeIn>

              {/* Metrics - bottom right */}
              <FadeIn delay={650} className="absolute bottom-[10px] right-[5px] z-20 w-[210px]">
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
                <line x1="115" y1="100" x2="150" y2="160" stroke="url(#line-grad)" strokeWidth="1" strokeDasharray="4 4" />
                <line x1="240" y1="120" x2="260" y2="160" stroke="url(#line-grad)" strokeWidth="1" strokeDasharray="4 4" />
                <line x1="170" y1="260" x2="280" y2="280" stroke="url(#line-grad)" strokeWidth="1" strokeDasharray="4 4" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
