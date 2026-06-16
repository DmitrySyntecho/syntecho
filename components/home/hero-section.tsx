"use client";

import { ArrowRight, CheckCircle2 } from "lucide-react";
import { FadeIn } from "@/components/fade-in";
import { useEffect, useRef, useState } from "react";
import { QuoteFormModal } from "@/components/quote-form-modal";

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
function useCountUp(target: number, duration = 1300, startDelay = 300) {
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

/** Reveal items one-by-one; returns the count currently visible. */
function useStaggeredReveal(count: number, step = 380, startDelay = 250) {
  const [visible, setVisible] = useState(0);
  const reduced = usePrefersReducedMotion();
  useEffect(() => {
    if (reduced) {
      setVisible(count);
      return;
    }
    const timers: number[] = [];
    for (let i = 1; i <= count; i++) {
      timers.push(window.setTimeout(() => setVisible(i), startDelay + i * step));
    }
    return () => timers.forEach(clearTimeout);
  }, [count, step, startDelay, reduced]);
  return visible;
}

/** Reveal a fixed number of chars over time (typewriter). */
function useTypedChars(total: number, charDelay = 28, startDelay = 350) {
  const [n, setN] = useState(0);
  const reduced = usePrefersReducedMotion();
  useEffect(() => {
    if (reduced) {
      setN(total);
      return;
    }
    let i = 0;
    let timer = 0;
    const tick = () => {
      i += 1;
      setN(i);
      if (i < total) timer = window.setTimeout(tick, charDelay);
    };
    const start = window.setTimeout(tick, startDelay);
    return () => {
      clearTimeout(timer);
      clearTimeout(start);
    };
  }, [total, charDelay, startDelay, reduced]);
  return n;
}

/* ---------- Floating visual blocks (animated) ---------- */

const codeTokens: { t: string; c: string }[] = [
  { t: "const ", c: "text-primary/80" },
  { t: "pipeline", c: "text-accent" },
  { t: " = {\n  ", c: "text-foreground/40" },
  { t: "client: ", c: "text-foreground/50" },
  { t: '"Enterprise"', c: "text-green-400/80" },
  { t: ",\n  ", c: "text-foreground/40" },
  { t: "stack: ", c: "text-foreground/50" },
  { t: "[", c: "text-foreground/40" },
  { t: '"Odoo"', c: "text-green-400/80" },
  { t: ", ", c: "text-foreground/40" },
  { t: '"AI"', c: "text-green-400/80" },
  { t: "]", c: "text-foreground/40" },
  { t: ",\n  ", c: "text-foreground/40" },
  { t: "status: ", c: "text-foreground/50" },
  { t: '"DEPLOYED"', c: "text-green-400/80" },
  { t: ",\n};", c: "text-foreground/40" },
];
const codeTotalChars = codeTokens.reduce((sum, tok) => sum + tok.t.length, 0);

function CodeBlock() {
  const shown = useTypedChars(codeTotalChars);
  const typing = shown < codeTotalChars;

  // Slice tokens by the number of revealed characters.
  let remaining = shown;
  const rendered = codeTokens.map((tok, idx) => {
    const take = Math.max(0, Math.min(tok.t.length, remaining));
    remaining -= tok.t.length;
    return (
      <span key={idx} className={tok.c}>
        {tok.t.slice(0, take)}
      </span>
    );
  });

  return (
    <div className="rounded-xl border border-border/40 bg-card/80 p-3 shadow-2xl shadow-primary/10 backdrop-blur-sm">
      <div className="mb-2 flex items-center gap-1.5">
        <div className="h-2 w-2 rounded-full bg-destructive/60" />
        <div className="h-2 w-2 rounded-full bg-yellow-500/60" />
        <div className="h-2 w-2 rounded-full bg-green-500/60" />
        <span className="ml-2 text-[9px] font-mono text-foreground/30">system.config.ts</span>
      </div>
      <pre className="min-h-[68px] font-mono text-[10px] leading-relaxed whitespace-pre-wrap">
        {rendered}
        <span
          className={`inline-block w-[5px] -mb-0.5 h-3 translate-y-0.5 bg-primary/70 ${typing ? "animate-pulse" : "opacity-0"}`}
        />
      </pre>
    </div>
  );
}

function TaskBoard() {
  const tasks = [
    { task: "CRM Integration", color: "bg-green-500" },
    { task: "AI Agent Setup", color: "bg-primary" },
    { task: "Portal Dashboard", color: "bg-foreground/20" },
  ];
  const visible = useStaggeredReveal(tasks.length, 420, 500);

  return (
    <div className="rounded-xl border border-border/40 bg-card/80 p-3 shadow-2xl shadow-accent/10 backdrop-blur-sm">
      <div className="mb-2 flex items-center justify-between">
        <span className="text-[10px] font-semibold text-foreground/70">Sprint Board</span>
        <span className="rounded-full bg-accent/15 px-1.5 py-0.5 text-[8px] font-medium text-accent">Active</span>
      </div>
      <div className="space-y-1.5">
        {tasks.map((item, i) => (
          <div
            key={item.task}
            className="flex items-center gap-2 rounded-lg bg-secondary/50 px-2.5 py-1 transition-all duration-500"
            style={{
              opacity: i < visible ? 1 : 0,
              transform: i < visible ? "translateY(0)" : "translateY(6px)",
            }}
          >
            <div className={`h-1.5 w-1.5 rounded-full ${item.color}`} />
            <span className="text-[9px] text-foreground/60">{item.task}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function MindMap() {
  const nodes = [
    { label: "CRM", bg: "bg-accent/15", text: "text-accent" },
    { label: "Billing", bg: "bg-green-500/15", text: "text-green-400" },
    { label: "Ops", bg: "bg-primary/15", text: "text-primary" },
  ];
  // step 0: core, 1: trunk line, 2: children + their connectors
  const step = useStaggeredReveal(3, 450, 650);

  return (
    <div className="rounded-xl border border-border/40 bg-card/80 p-3 shadow-2xl shadow-purple-500/10 backdrop-blur-sm">
      <div className="mb-2 text-[10px] font-semibold text-foreground/70">System Architecture</div>
      <div className="flex flex-col items-center gap-1">
        <div
          className="rounded-lg bg-primary/20 px-2.5 py-0.5 text-[9px] font-medium text-primary transition-all duration-500"
          style={{ opacity: step >= 1 ? 1 : 0, transform: step >= 1 ? "scale(1)" : "scale(0.85)" }}
        >
          Business Core
        </div>
        <div
          className="h-2 w-px origin-top bg-border/60 transition-transform duration-300"
          style={{ transform: step >= 2 ? "scaleY(1)" : "scaleY(0)" }}
        />
        <div className="flex gap-2">
          {nodes.map((node) => (
            <div key={node.label} className="flex flex-col items-center gap-0.5">
              <div
                className="h-1.5 w-px origin-top bg-border/60 transition-transform duration-300"
                style={{ transform: step >= 3 ? "scaleY(1)" : "scaleY(0)" }}
              />
              <div
                className={`rounded-md ${node.bg} px-1.5 py-0.5 text-[8px] font-medium ${node.text} transition-all duration-500`}
                style={{ opacity: step >= 3 ? 1 : 0, transform: step >= 3 ? "scale(1)" : "scale(0.8)" }}
              >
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
  const metrics = [
    { label: "Perf", value: 94, color: "bg-accent" },
    { label: "SEO", value: 98, color: "bg-green-500" },
    { label: "Speed", value: 96, color: "bg-primary" },
  ];
  const [filled, setFilled] = useState(false);
  const reduced = usePrefersReducedMotion();
  useEffect(() => {
    if (reduced) {
      setFilled(true);
      return;
    }
    const t = window.setTimeout(() => setFilled(true), 800);
    return () => clearTimeout(t);
  }, [reduced]);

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
        {metrics.map((metric, i) => (
          <MetricRow key={metric.label} metric={metric} filled={filled} index={i} />
        ))}
      </div>
    </div>
  );
}

function MetricRow({
  metric,
  filled,
  index,
}: {
  metric: { label: string; value: number; color: string };
  filled: boolean;
  index: number;
}) {
  const shown = useCountUp(filled ? metric.value : 0, 1100, 800 + index * 120);
  return (
    <div className="flex items-center gap-2">
      <span className="w-8 text-[8px] text-foreground/40">{metric.label}</span>
      <div className="h-1 flex-1 overflow-hidden rounded-full bg-secondary">
        <div
          className={`h-full rounded-full ${metric.color} transition-[width] duration-1000 ease-out`}
          style={{ width: filled ? `${metric.value}%` : "0%", transitionDelay: `${index * 120}ms` }}
        />
      </div>
      <span className="w-6 text-right text-[8px] font-medium text-foreground/60">{shown}%</span>
    </div>
  );
}

/* ---------- Animated stat counter ---------- */

function StatCounter({ value, label }: { value: string; label: string }) {
  const match = value.match(/^(\d+)(.*)$/);
  const target = match ? parseInt(match[1], 10) : 0;
  const suffix = match ? match[2] : value;
  const shown = useCountUp(target, 1400, 450);
  return (
    <div>
      <div className="gradient-text-bright text-2xl font-bold md:text-3xl tabular-nums">
        {match ? `${shown}${suffix}` : value}
      </div>
      <div className="mt-0.5 text-[9px] font-medium uppercase tracking-[0.2em] text-foreground/35">
        {label}
      </div>
    </div>
  );
}

/* ---------- Main Hero ---------- */

export function HeroSection() {
  const [modalOpen, setModalOpen] = useState(false);
  const linesRef = useRef<SVGSVGElement>(null);

  return (
    <section className="relative overflow-hidden pt-24 pb-10 lg:pt-28 lg:pb-14">
      {/* Radial gradient spotlight (center bloom) */}
      <div className="pointer-events-none absolute inset-0">
        <div className="grid-pattern absolute inset-0" />
        <div
          className="absolute inset-0"
          style={{
            background: 'radial-gradient(ellipse 70% 50% at 50% 40%, oklch(0.58 0.23 290 / 0.2) 0%, transparent 70%)',
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background: 'radial-gradient(ellipse 50% 40% at 60% 35%, oklch(0.72 0.15 195 / 0.12) 0%, transparent 60%)',
          }}
        />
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
              <h1 className="text-3xl font-bold leading-[1.1] tracking-tight text-balance text-foreground sm:text-4xl lg:text-5xl xl:text-[3.2rem]">
                Software Development Company Built for Business Growth
              </h1>
            </FadeIn>

            <FadeIn delay={200}>
              <p className="mt-5 max-w-xl text-lg leading-relaxed text-foreground/70">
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
                  <li key={item} className="flex items-center gap-2.5 text-sm text-foreground/70">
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
                <p className="microcopy">No credit card. 30-min call. Get a custom roadmap.</p>
              </div>
            </FadeIn>

            {/* Stats Row */}
            <FadeIn delay={400}>
              <div className="mt-8 flex flex-wrap gap-6">
                {stats.map((stat) => (
                  <StatCounter key={stat.label} value={stat.value} label={stat.label} />
                ))}
              </div>
            </FadeIn>
          </div>

          {/* RIGHT -- Floating Visual Cards */}
          <div className="relative hidden lg:block">
            <div className="relative h-[380px]">
              <FadeIn delay={200} className="absolute top-0 left-0 z-10 w-[230px]">
                <CodeBlock />
              </FadeIn>

              <FadeIn delay={350} className="absolute top-2 right-0 z-20 w-[190px]">
                <TaskBoard />
              </FadeIn>

              <FadeIn delay={500} className="absolute top-[155px] left-[50px] z-30 w-[200px]">
                <MindMap />
              </FadeIn>

              <FadeIn delay={650} className="absolute bottom-[10px] right-[5px] z-20 w-[210px]">
                <MetricsCard />
              </FadeIn>

              {/* Decorative connection lines — draw in after cards appear */}
              <svg ref={linesRef} className="absolute inset-0 h-full w-full" xmlns="http://www.w3.org/2000/svg">
                <defs>
                  <linearGradient id="line-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" style={{ stopColor: 'oklch(0.72 0.15 195)', stopOpacity: 0.3 }} />
                    <stop offset="100%" style={{ stopColor: 'oklch(0.58 0.23 290)', stopOpacity: 0.1 }} />
                  </linearGradient>
                </defs>
                {[
                  { x1: 115, y1: 100, x2: 150, y2: 160 },
                  { x1: 240, y1: 120, x2: 260, y2: 160 },
                  { x1: 170, y1: 260, x2: 280, y2: 280 },
                ].map((l, i) => (
                  <line
                    key={i}
                    x1={l.x1}
                    y1={l.y1}
                    x2={l.x2}
                    y2={l.y2}
                    stroke="url(#line-grad)"
                    strokeWidth="1"
                    strokeDasharray="4 4"
                    className="hero-connector"
                    style={{ animationDelay: `${900 + i * 200}ms` }}
                  />
                ))}
              </svg>
            </div>
          </div>
        </div>
      </div>

      <QuoteFormModal isOpen={modalOpen} onClose={() => setModalOpen(false)} />
    </section>
  );
}
