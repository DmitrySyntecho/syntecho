import Link from "next/link";
import { ArrowRight, Phone, FileSearch } from "lucide-react";
import { FadeIn } from "@/components/fade-in";

const trustLogos = [
  "HubSpot", "Salesforce", "Stripe", "QuickBooks", "AWS", "Cloudflare", "OpenAI",
];

const stats = [
  { value: "50+", label: "Projects Delivered" },
  { value: "98%", label: "Client Retention" },
  { value: "4.9/5", label: "Avg. Satisfaction" },
];

export function HeroSection() {
  return (
    <section className="relative overflow-hidden pt-32 pb-20 lg:pt-44 lg:pb-32">
      {/* Background Effects */}
      <div className="pointer-events-none absolute inset-0">
        <div className="grid-pattern absolute inset-0" />
        <div className="absolute top-20 left-1/4 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-primary/20 blur-[160px]" />
        <div className="absolute right-1/4 bottom-10 h-[400px] w-[400px] translate-x-1/2 rounded-full bg-accent/12 blur-[140px]" />
        <div className="vignette absolute inset-0" />
      </div>

      <div className="relative mx-auto max-w-7xl px-6 text-center">
        <FadeIn>
          <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5">
            <div className="h-1.5 w-1.5 animate-pulse rounded-full bg-primary" />
            <span className="text-sm font-medium text-primary">
              Software Engineering + AI Automation
            </span>
          </div>
        </FadeIn>

        <FadeIn delay={100}>
          <h1 className="mx-auto max-w-5xl text-balance text-4xl font-bold leading-[1.1] tracking-tight md:text-5xl lg:text-6xl xl:text-7xl">
            <span className="text-foreground">
              We Engineer the Systems That{" "}
            </span>
            <span className="gradient-text">Power Your Business</span>
          </h1>
        </FadeIn>

        <FadeIn delay={200}>
          <p className="mx-auto mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-foreground/70 md:text-xl">
            Vectris builds custom software, automates workflows with AI, and connects
            your CRM, payments, and operations into one reliable system that scales with you.
          </p>
        </FadeIn>

        <FadeIn delay={250}>
          <p className="mx-auto mt-4 max-w-xl text-pretty text-sm leading-relaxed text-foreground/50">
            From business systems engineering to AI-powered automation, we help growth-stage
            companies eliminate manual work, fix broken integrations, and build infrastructure
            that actually works.
          </p>
        </FadeIn>

        <FadeIn delay={300}>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              href="/contact"
              className="group inline-flex items-center gap-2 rounded-xl bg-primary px-7 py-3.5 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/25 transition-all hover:bg-primary/90 hover:shadow-xl hover:shadow-primary/30"
            >
              <Phone className="h-4 w-4" />
              Book a Call
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
            <Link
              href="/assessment"
              className="inline-flex items-center gap-2 rounded-xl border border-primary/50 px-7 py-3.5 text-sm font-semibold text-primary transition-all hover:bg-primary/10"
            >
              <FileSearch className="h-4 w-4" />
              Get a Free Assessment
            </Link>
          </div>
        </FadeIn>

        {/* Social Proof Stats */}
        <FadeIn delay={350}>
          <div className="mt-16 flex flex-wrap items-center justify-center gap-8 md:gap-12">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-2xl font-bold text-foreground md:text-3xl">{stat.value}</div>
                <div className="mt-1 text-xs font-medium uppercase tracking-wider text-foreground/40">{stat.label}</div>
              </div>
            ))}
          </div>
        </FadeIn>

        {/* Trust Logos */}
        <FadeIn delay={400}>
          <div className="mt-16">
            <p className="mb-5 text-xs font-medium uppercase tracking-[0.2em] text-foreground/40">
              Trusted Platforms We Work With
            </p>
            <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 md:gap-x-12">
              {trustLogos.map((platform) => (
                <span
                  key={platform}
                  className="text-sm font-medium text-foreground/30 transition-colors hover:text-foreground/60"
                >
                  {platform}
                </span>
              ))}
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
